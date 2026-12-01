#include "remotelink/websocket_server.hpp"
#include "remotelink/h264_encoder.hpp"

#include <rtc/websocket.hpp>
#include <nlohmann/json.hpp>

#include <algorithm>
#include <array>
#include <atomic>
#include <chrono>
#include <future>
#include <iostream>
#include <stdexcept>
#include <thread>

using namespace std::chrono_literals;
using json = nlohmann::json;

namespace {
void require(bool condition, const char* message) {
    if (!condition) throw std::runtime_error(message);
}

template <class Predicate>
void wait_until(Predicate predicate, const char* message) {
    const auto deadline = std::chrono::steady_clock::now() + 5s;
    while (!predicate()) {
        require(std::chrono::steady_clock::now() < deadline, message);
        std::this_thread::sleep_for(5ms);
    }
}

rtc::message_variant receive(rtc::WebSocket& client) {
    std::optional<rtc::message_variant> message;
    wait_until([&] { message = client.receive(); return message.has_value(); },
               "timed out waiting for WebSocket message");
    return std::move(*message);
}

json receive_json(rtc::WebSocket& client) {
    return json::parse(std::get<std::string>(receive(client)));
}
}

int main() try {
    std::promise<std::string> start, input;
    std::atomic_uint sessions_started = 0;
    std::atomic_uint sessions_closed = 0;
    std::atomic_uint key_frame_requests = 0;
    remotelink::WebSocketServer server(0, {"stream-test-admin", "stream-test-user"});
    server.set_targets({{"desktop", "Desktop", "localhost", "", "freerdp", 640, 480}});
    server.set_user_target_permissions({{}, {"desktop"}});
    server.set_start_handler([&](const std::string& id, const auto&...) {
        if (++sessions_started == 1) start.set_value(id);
        return true;
    });
    server.set_input_handler([&](const std::string&, const std::string& data) { input.set_value(data); });
    server.set_close_handler([&](const std::string&) { ++sessions_closed; });
    server.set_key_frame_handler([&](const std::string&) { ++key_frame_requests; });
    rtc::WebSocket client;
    client.open("ws://127.0.0.1:" + std::to_string(server.port()) + "/ws");
    wait_until([&] { return client.isOpen(); }, "WebSocket did not open");
    client.send(R"({"type":"authenticate","token":"stream-test-user"})");
    require(receive_json(client).at("type") == "authenticated", "authentication failed");
    client.send(R"({"type":"start","target":"other"})");
    require(receive_json(client).at("message") == "target-not-authorized", "unassigned target accepted");
    client.send(R"({"type":"start","target":"desktop","sound":true})");
    require(receive_json(client).at("type") == "started", "session did not start");
    const auto peer = start.get_future().get();
    remotelink::EncodedFrame delta;
    delta.annex_b = {std::byte{0}, std::byte{0}, std::byte{1}, std::byte{0x41}};
    require(!server.send(peer, delta) && key_frame_requests == 1,
            "new stream must request an IDR before sending dependent frames");

    remotelink::Frame frame;
    frame.width = 640;
    frame.height = 480;
    frame.stride = frame.width * 4;
    frame.pixels.resize(frame.stride * frame.height, std::byte{0x40});
    remotelink::H264Encoder encoder(frame.width, frame.height, 30, 2000000);
    const auto encoded = encoder.encode(frame);
    require(encoded.key_frame && !encoded.annex_b.empty(), "encoder did not emit first IDR");
    require(server.send(peer, encoded), "frame was dropped");
    auto video = std::get<rtc::binary>(receive(client));
    require(video.size() == 10 + encoded.annex_b.size() && video[0] == std::byte{1} &&
            video[1] == std::byte{1} && std::equal(encoded.annex_b.begin(), encoded.annex_b.end(), video.begin() + 10),
            "H.264 payload or header changed in transit");

    const std::array<std::uint8_t, 4> samples{0x34, 0x12, 0xba, 0xdc};
    server.send_audio(peer, samples.data(), samples.size(), 48000, 2);
    const auto audio = std::get<rtc::binary>(receive(client));
    const std::array<std::uint8_t, 10> expected{2, 2, 0, 0, 0xbb, 0x80, 0x34, 0x12, 0xba, 0xdc};
    require(audio.size() == expected.size() && std::equal(expected.begin(), expected.end(), audio.begin(),
        [](auto value, std::byte byte) { return value == std::to_integer<unsigned>(byte); }), "invalid stereo PCM message");

    const json key{{"type", "key"}, {"code", "ShiftLeft"}, {"down", true}};
    client.send(json{{"type", "input"}, {"event", key}}.dump());
    auto received_input = input.get_future();
    require(received_input.wait_for(5s) == std::future_status::ready &&
            json::parse(received_input.get()) == key, "input did not reach session");
    client.send(R"({"type":"stop"})");
    require(receive_json(client).at("type") == "stopped" && sessions_closed == 1,
            "stop was not acknowledged after releasing the session");
    client.send(R"({"type":"start","target":"desktop"})");
    require(receive_json(client).at("type") == "started" && sessions_started == 2,
            "authenticated peer could not restart a session");
    client.close();
    wait_until([&] { return sessions_closed == 2; }, "disconnected session was not released");
    return 0;
} catch (const std::exception& error) {
    std::cerr << error.what() << '\n';
    return 1;
}
