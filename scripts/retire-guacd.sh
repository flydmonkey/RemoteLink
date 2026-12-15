#!/usr/bin/env bash
set -euo pipefail

# Only retire the unit installed by older RemoteLink releases.
unit=/etc/systemd/system/remotelink-guacd.service
if [[ -f "$unit" && ! -L "$unit" ]] && grep -Fq -- '--name remotelink-guacd ' "$unit"; then
    systemctl disable --now remotelink-guacd.service
    rm -f -- "$unit"
    systemctl daemon-reload
fi

# Upgrades copy the web tree over the previous version.
web=/opt/remotelink/web
rm -f -- "$web/guacamole-session.html"
vendor="$web/vendor/guacamole"
if [[ -d "$vendor" && ! -L "$vendor" ]]; then
    rm -f -- "$vendor/guacamole-common.min.js" "$vendor/guacamole-common.min.mjs" "$vendor/LICENSE"
    rmdir --ignore-fail-on-non-empty "$vendor"
fi
