#pragma once

#include "remotelink/rdp_frame_source.hpp"

#include <string>
#include <string_view>
#include <vector>

namespace remotelink {

// Existing registries may name the retired backend. Load those targets as FreeRDP.
inline bool valid_stored_rdp_backend(std::string_view backend) {
    return backend == "freerdp" || backend == "guacamole";
}

struct TargetConfig {
    std::string id;
    std::string name;
    std::string group;
    std::string rdp_backend = "freerdp";
    std::string performance_preset = "balanced";
    bool allow_audio = true;
    bool allow_printing = true;
    bool allow_files = true;
    RdpConnectionOptions rdp;
};

std::vector<TargetConfig> load_targets(const std::string& path,
                                       const std::string& allowed_hosts);

}  // namespace remotelink
