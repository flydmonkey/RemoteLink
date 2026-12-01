#include "remotelink/websocket_server.hpp"
#include "remotelink/security_policy.hpp"

#include <rtc/global.hpp>
#include <rtc/websocketserver.hpp>
#include <nlohmann/json.hpp>

#include <algorithm>
#include <atomic>
#include <chrono>
#include <cstring>
#include <iostream>
#include <stdexcept>

namespace remotelink {
using json = nlohmann::json;

namespace {
constexpr std::size_t control_message_limit = 1024 * 1024;
constexpr std::size_t media_message_limit = 16 * 1024 * 1024;
constexpr std::size_t media_queue_limit = 512 * 1024;

template <typename UInt>
void write_big_endian(std::byte* output, UInt value) {
    for (auto i = sizeof(value); i > 0; --i) {
        output[i - 1] = static_cast<std::byte>(value & 0xff);
        value >>= 8;
    }
}
}  // namespace

struct WebSocketServer::Peer {
    std::string id;
    std::shared_ptr<rtc::WebSocket> socket;
    std::atomic_bool authenticated = false;
    std::atomic_bool started = false;
    std::atomic_bool stop_requested = false;
    std::size_t user_identity = 0;
    // Serialize media with the start acknowledgement and bound the shared send queue.
    std::mutex media_mutex;
    bool waiting_for_key_frame = true;
    bool requested_key_frame = false;
    const std::chrono::steady_clock::time_point created_at = std::chrono::steady_clock::now();
};

WebSocketServer::WebSocketServer(std::uint16_t port, std::vector<std::string> access_tokens)
    : access_tokens_(std::move(access_tokens)) {
    if (access_tokens_.empty()) {
        throw std::invalid_argument("at least one access token must be configured");
    }
    rtc::InitLogger(rtc::LogLevel::Warning);
    rtc::WebSocketServer::Configuration config;
    config.port = port;
    config.bindAddress = "127.0.0.1";  // HttpServer terminates TLS for /ws.
    config.maxMessageSize = media_message_limit;
    server_ = std::make_unique<rtc::WebSocketServer>(std::move(config));
    server_->onClient([this](std::shared_ptr<rtc::WebSocket> socket) {
        accept(socket);
    });
    maintenance_thread_ = std::jthread([this](std::stop_token token) { reap_peers(token); });
}

WebSocketServer::~WebSocketServer() { stop(); }

void WebSocketServer::stop() {
    server_->stop();
    maintenance_thread_.request_stop();
    peer_closed_.notify_one();
    if (maintenance_thread_.joinable()) maintenance_thread_.join();
}

// A FreeRDP disconnect can block. Finish pending socket callbacks and release
// each session here so the WebSocket receive thread can keep servicing clients.
void WebSocketServer::reap_peers(std::stop_token stop_token) {
    for (;;) {
        std::vector<std::shared_ptr<Peer>> retired;
        std::vector<std::shared_ptr<Peer>> stopping_sessions;
        PeerHandler close;
        bool stopping;
        {
            std::unique_lock lock(mutex_);
            peer_closed_.wait_for(lock, std::chrono::seconds(1), [&] {
                return stop_token.stop_requested() || std::any_of(peers_.begin(), peers_.end(),
                    [](const auto& peer) { return peer->socket->isClosed() || peer->stop_requested; });
            });
            stopping = stop_token.stop_requested();
            const auto now = std::chrono::steady_clock::now();
            std::erase_if(peers_, [&](const auto& peer) {
                if (!stopping && !peer->socket->isClosed() &&
                    (peer->authenticated || now - peer->created_at < std::chrono::seconds(10))) {
                    if (peer->stop_requested) stopping_sessions.push_back(peer);
                    return false;
                }
                retired.push_back(peer);
                return true;
            });
            close = close_handler_;
        }

        for (const auto& peer : retired) {
            // libdatachannel synchronizes callback removal with callbacks in flight,
            // including a start handler racing the transport shutdown.
            peer->socket->resetCallbacks();
            if (!stopping && !peer->authenticated && peer->socket->isOpen()) {
                try {
                    peer->socket->send(json{{"type", "error"}, {"message", "authentication timeout"}}.dump());
                } catch (const std::exception&) {}
            }
            peer->socket->forceClose();
        }
        auto stop_session = [&](const std::shared_ptr<Peer>& peer) {
            if (!peer->started.exchange(false) || !close) return;
            try { close(peer->id); }
            catch (const std::exception& error) {
                std::cerr << "session stop failed: " << error.what() << '\n';
            }
        };
        for (const auto& peer : retired) stop_session(peer);
        for (const auto& peer : stopping_sessions) {
            stop_session(peer);
            // All producers from the previous session have stopped. Serialize
            // the acknowledgement with the next session's first media message.
            std::lock_guard lock(peer->media_mutex);
            peer->waiting_for_key_frame = true;
            peer->requested_key_frame = false;
            peer->stop_requested = false;
            try {
                if (peer->socket->isOpen()) peer->socket->send(json{{"type", "stopped"}}.dump());
            } catch (const std::exception&) {
                peer->socket->close();
            }
        }
        if (stopping) return;
    }
}

void WebSocketServer::set_targets(std::vector<PublicTarget> targets) {
    std::lock_guard lock(mutex_); targets_ = std::move(targets);
}
void WebSocketServer::set_user_target_permissions(
    std::vector<std::vector<std::string>> permissions) {
    std::lock_guard lock(mutex_); user_target_permissions_ = std::move(permissions);
}
void WebSocketServer::set_access_tokens(std::vector<std::string> access_tokens) {
    std::lock_guard lock(mutex_); access_tokens_ = std::move(access_tokens);
}
void WebSocketServer::set_start_handler(StartHandler handler) {
    std::lock_guard lock(mutex_); start_handler_ = std::move(handler);
}
void WebSocketServer::set_input_handler(InputHandler handler) {
    std::lock_guard lock(mutex_);
    input_handler_ = std::move(handler);
}
void WebSocketServer::set_bitrate_handler(BitrateHandler handler) {
    std::lock_guard lock(mutex_); bitrate_handler_ = std::move(handler);
}

void WebSocketServer::set_key_frame_handler(PeerHandler handler) {
    std::lock_guard lock(mutex_);
    key_frame_handler_ = std::move(handler);
}
void WebSocketServer::set_close_handler(PeerHandler handler) {
    std::lock_guard lock(mutex_); close_handler_ = std::move(handler);
}
std::uint16_t WebSocketServer::port() const {
    return server_->port();
}

void WebSocketServer::accept(const std::shared_ptr<rtc::WebSocket>& socket) {
    auto peer = std::make_shared<Peer>();
    peer->socket = socket;
    {
        std::lock_guard lock(mutex_);
        if (peers_.size() >= 8) {
            socket->forceClose();
            return;
        }
        peer->id = std::to_string(next_peer_id_++);
        peers_.push_back(peer);
    }

    socket->onClosed([this] { peer_closed_.notify_one(); });
    socket->onMessage([this, weak = std::weak_ptr<Peer>(peer)](rtc::message_variant data) {
        auto locked = weak.lock();
        if (!locked) return;
        const auto* text = std::get_if<std::string>(&data);
        if (!text || text->size() > control_message_limit) {
            locked->socket->close();
            return;
        }
        try {
            handle_message(locked, *text);
        } catch (const std::exception& error) {
            std::cerr << "WSS session error: " << error.what() << '\n';
            locked->socket->close();
        }
    });
}

void WebSocketServer::handle_message(const std::shared_ptr<Peer>& peer,
                                     const std::string& message) {
    const json payload = json::parse(message);
    const std::string type = payload.value("type", "");

    if (!peer->authenticated) {
        if (type != "authenticate") {
            peer->socket->send(json{{"type", "auth-error"}, {"message", "authentication required"}}.dump());
            peer->socket->close();
            return;
        }
        const std::string supplied = payload.value("token", "");
        std::vector<std::string> access_tokens;
        { std::lock_guard lock(mutex_); access_tokens = access_tokens_; }
        const auto identity = access_token_identity(supplied, access_tokens);
        if (!identity) {
            peer->socket->send(json{{"type", "auth-error"}, {"message", "invalid access token"}}.dump());
            peer->socket->close();
            return;
        }
        peer->user_identity = *identity;
        peer->authenticated = true;
        json targets = json::array();
        {
            std::lock_guard lock(mutex_);
            const auto permitted = [&](const std::string& target_id) {
                if (*identity == 0) return true;
                if (*identity >= user_target_permissions_.size()) return false;
                const auto& ids = user_target_permissions_[*identity];
                return std::find(ids.begin(), ids.end(), target_id) != ids.end();
            };
            for (const auto& target : targets_) if (permitted(target.id)) targets.push_back({
                {"id", target.id}, {"name", target.name},
                {"host", target.host}, {"username", target.username},
                {"backend", target.backend},
                {"width", target.width}, {"height", target.height},
                {"bitrate", target.bitrate}, {"maxFps", target.max_fps},
                {"sound", target.sound}, {"printer", target.printer},
                {"files", target.files}, {"clipboard", target.clipboard}});
        }
        peer->socket->send(json{{"type", "authenticated"}, {"targets", targets}}.dump());
        return;
    }

    if (type == "start") {
        if (peer->started || peer->stop_requested) {
            peer->socket->send(json{{"type", "error"}, {"message", "session already started"}}.dump());
            return;
        }
        const std::string target = payload.value("target", "");
        {
            std::lock_guard lock(mutex_);
            const bool permitted = peer->user_identity == 0 ||
                (peer->user_identity < user_target_permissions_.size() &&
                 std::find(user_target_permissions_[peer->user_identity].begin(),
                           user_target_permissions_[peer->user_identity].end(), target) !=
                     user_target_permissions_[peer->user_identity].end());
            if (!permitted) {
                peer->socket->send(json{{"type", "error"}, {"message", "target-not-authorized"}}.dump());
                return;
            }
        }
        const std::string host = payload.value("host", "");
        const std::string username = payload.value("username", "");
        const std::string password = payload.value("password", "");
        const std::uint32_t width = payload.value("width", 0U);
        const std::uint32_t height = payload.value("height", 0U);
        const std::uint32_t bitrate = payload.value("bitrate", 4'000'000U);
        const std::uint32_t max_fps = payload.value("maxFps", 30U);
        const bool show_wallpaper = payload.value("wallpaper", true);
        const bool font_smoothing = payload.value("fontSmoothing", true);
        const bool full_window_drag = payload.value("fullWindowDrag", true);
        const bool menu_animations = payload.value("menuAnimations", false);
        const bool desktop_composition = payload.value("desktopComposition", true);
        const bool redirect_clipboard = payload.value("clipboard", true);
        const bool audio_playback = payload.value("sound", true);
        const bool redirect_printers = payload.value("printer", false);
        const bool redirect_files = payload.value("files", false);
        StartHandler start;
        { std::lock_guard lock(mutex_); start = start_handler_; }
        std::string error;
        if (!start || !start(peer->id, target, host, username, password, width, height,
                             bitrate, max_fps, show_wallpaper, font_smoothing,
                             full_window_drag, menu_animations, desktop_composition,
                             redirect_clipboard, audio_playback, redirect_printers, redirect_files,
                             peer->user_identity, error)) {
            peer->socket->send(json{{"type", "error"}, {"message", error.empty() ? "unable to start session" : error}}.dump());
            return;
        }
        // The reaper waits for this callback before checking started. Register
        // the successful start even if sending the acknowledgement now fails.
        std::lock_guard media_lock(peer->media_mutex);
        peer->started = true;
        peer->socket->send(json{{"type", "started"}}.dump());
        return;
    }

    if (!peer->started || peer->stop_requested) return;
    if (type == "input") {
        const auto& event = payload.at("event");
        if (!event.is_object()) return;
        InputHandler handler;
        { std::lock_guard lock(mutex_); handler = input_handler_; }
        if (handler) handler(peer->id, event.dump());
    } else if (type == "key-frame") {
        PeerHandler handler;
        { std::lock_guard lock(mutex_); handler = key_frame_handler_; }
        if (handler) handler(peer->id);
    } else if (type == "set-bitrate") {
        BitrateHandler handler;
        { std::lock_guard lock(mutex_); handler = bitrate_handler_; }
        const auto bitrate = payload.value("bitrate", 0U);
        if (handler && bitrate >= 500'000U && bitrate <= 20'000'000U)
            handler(peer->id, bitrate);
    } else if (type == "ping" && payload.contains("id") && payload["id"].is_number_unsigned()) {
        peer->socket->send(json{{"type", "pong"}, {"id", payload["id"]}}.dump());
    } else if (type == "stop") {
        peer->stop_requested = true;
        peer_closed_.notify_one();
    }
}

std::shared_ptr<WebSocketServer::Peer> WebSocketServer::find_peer(const std::string& peer_id) const {
    std::lock_guard lock(mutex_);
    const auto it = std::find_if(peers_.begin(), peers_.end(),
        [&](const auto& item) { return item->id == peer_id; });
    return it == peers_.end() ? nullptr : *it;
}

bool WebSocketServer::send(const std::string& peer_id, const EncodedFrame& frame) {
    const auto peer = find_peer(peer_id);
    if (!peer || frame.annex_b.empty()) return false;
    std::unique_lock media_lock(peer->media_mutex);
    if (!peer->started || peer->stop_requested || !peer->socket->isOpen()) return false;
    if (peer->socket->bufferedAmount() >= media_queue_limit ||
        frame.annex_b.size() > media_message_limit - 10) {
        peer->waiting_for_key_frame = true;
        peer->requested_key_frame = false;
        return false;
    }
    if (peer->waiting_for_key_frame && !frame.key_frame) {
        if (!peer->requested_key_frame) {
            peer->requested_key_frame = true;
            media_lock.unlock();
            PeerHandler handler;
            { std::lock_guard lock(mutex_); handler = key_frame_handler_; }
            if (handler) handler(peer_id);
        }
        return false;
    }

    // One WebSocket message holds one Annex B access unit. Video headers are
    // type, key-frame flag, then a big-endian microsecond timestamp.
    const auto elapsed = std::chrono::steady_clock::now() - peer->created_at;
    const auto timestamp = std::chrono::duration_cast<std::chrono::microseconds>(elapsed).count();
    rtc::binary packet(10 + frame.annex_b.size());
    packet[0] = std::byte{1};
    packet[1] = static_cast<std::byte>(frame.key_frame);
    write_big_endian(packet.data() + 2, static_cast<std::uint64_t>(timestamp));
    std::copy(frame.annex_b.begin(), frame.annex_b.end(), packet.begin() + 10);
    peer->socket->send(std::move(packet));
    peer->waiting_for_key_frame = false;
    peer->requested_key_frame = false;
    return true;
}

void WebSocketServer::send_audio(const std::string& peer_id, const std::uint8_t* pcm,
                                 std::size_t size, std::uint32_t sample_rate,
                                 std::uint16_t channels) {
    if (!pcm || size == 0 || size > media_message_limit - 6 ||
        sample_rate < 8000 || sample_rate > 48000 || (channels != 1 && channels != 2) ||
        size % (sizeof(std::int16_t) * channels) != 0) return;
    const auto peer = find_peer(peer_id);
    if (!peer) return;
    std::lock_guard media_lock(peer->media_mutex);
    if (!peer->started || peer->stop_requested || !peer->socket->isOpen() ||
        peer->socket->bufferedAmount() >= media_queue_limit) return;

    // RDP supplies interleaved signed 16-bit little-endian PCM. Preserve its
    // negotiated channel count and sample rate so the browser can schedule it.
    rtc::binary packet(6 + size);
    packet[0] = std::byte{2};
    packet[1] = static_cast<std::byte>(channels);
    write_big_endian(packet.data() + 2, sample_rate);
    std::memcpy(packet.data() + 6, pcm, size);
    try { peer->socket->send(std::move(packet)); }
    catch (const std::exception& error) {
        std::cerr << "audio send failed: " << error.what() << '\n';
    }
}

void WebSocketServer::send_session_status(const std::string& peer_id,
                                          const std::string& state) {
    const auto peer = find_peer(peer_id);
    if (!peer || !peer->authenticated.load()) return;
    try { peer->socket->send(json{{"type", "session-status"}, {"state", state}}.dump()); }
    catch (const std::exception& error) {
        std::cerr << "session status send failed: " << error.what() << '\n';
    }
}

void WebSocketServer::send_control(const std::string& peer_id,
                                   const std::string& message) {
    const auto peer = find_peer(peer_id);
    if (!peer || !peer->authenticated || !peer->socket->isOpen()) return;
    try { peer->socket->send(message); }
    catch (const std::exception& error) {
        std::cerr << "control send failed: " << error.what() << '\n';
    }
}

std::size_t WebSocketServer::peer_count() const {
    std::lock_guard lock(mutex_);
    return peers_.size();
}

bool WebSocketServer::disconnect_peer(const std::string& peer_id) {
    const auto peer = find_peer(peer_id);
    if (!peer) return false;
    peer->socket->close();
    return true;
}

}  // namespace remotelink
