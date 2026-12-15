import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
web = root / "web"
admin = (web / "admin.html").read_text(encoding="utf-8")
assert "connection-backend" not in admin
connect = (web / "connect.html").read_text(encoding="utf-8")
session = (web / "index.html").read_text(encoding="utf-8")
assert "loadTargets" in connect and "/api/rdp/targets" in connect
assert "ws.onclose = null" in session
settings = (web / "settings.html").read_text(encoding="utf-8")
i18n = (web / "i18n.js").read_text(encoding="utf-8")
vnc_session = (web / "vnc-session.html").read_text(encoding="utf-8")
ssh_session = (web / "ssh-session.html").read_text(encoding="utf-8")
localized_pages = [
    web / name
    for name in (
        "connect.html",
        "admin.html",
        "settings.html",
        "index.html",
        "vnc.html",
        "vnc-session.html",
        "ssh.html",
        "ssh-session.html",
        "users.html",
    )
]

favicon = (web / "favicon.ico").read_bytes()
assert favicon[:4] == b"\x00\x00\x01\x00", "favicon.ico is missing or invalid"

for native_dialog in ("prompt(", "confirm(", "alert("):
    assert native_dialog not in "\n".join((admin, connect, session, settings))

assert "connectionSearch" in admin and "connectionSort" in admin
assert "/api/admin/connections/update" in admin
assert "/api/admin/connections/delete" in admin
for field in ("visual-preset", "wallpaper", "max-fps", "clipboard"):
    assert f'id="{field}"' in settings, f"connection settings are missing {field}"
assert 'id="connection-video-bitrate"' not in admin
assert "selected.bitrate" in connect and "selected.sound" in connect
for option in ("maxFps", "wallpaper", "fontSmoothing", "fullWindowDrag",
               "menuAnimations", "desktopComposition", "clipboard"):
    assert option in session, f"FreeRDP session payload is missing {option}"
assert 'id="encoder"' not in settings
assert 'id="files"' in settings and "files:files.checked" in settings
assert "files: sessionOptions.files" in session
assert "redirect_files" in (root / "src" / "session_manager.cpp").read_text(encoding="utf-8")
assert "passwordFile" in (root / "src" / "main.cpp").read_text(encoding="utf-8")
assert '"password", target.rdp.password' not in (root / "src" / "main.cpp").read_text(encoding="utf-8")
for language in ("zh-TW", "en", "ja", "ko"):
    assert language in i18n
    assert language in session
assert "/rdp-media.js" in session
assert "VideoDecoder" in (web / "rdp-media.js").read_text(encoding="utf-8")
assert "whiteRatio" in session
assert "function translationRoot" in i18n
assert "function translationRoot" in session
for source, button_id in (
    (session, "logout"),
    (vnc_session, "disconnect"),
    (ssh_session, "disconnect"),
):
    button = re.search(
        rf"<button\b(?=[^>]*\bid=\"{button_id}\")[^>]*>", source, re.DOTALL
    ).group(0)
    assert 'class="disconnect-action"' in button
    assert 'aria-label="断开连接"' in button
    assert 'class="danger"' not in button
http_server = (root / "src" / "http_server.cpp").read_text(encoding="utf-8")
assert "actions.append(preview, download)" not in session
assert 'location.href = "/session";' in connect
assert 'resource_path == "/api/rdp/targets"' in http_server
assert not (web / "guacamole-session.html").exists()
assert not (web / "vendor" / "guacamole").exists()
for source in (admin, connect, settings, i18n, http_server):
    assert "guacamole" not in source.lower() and "guacd" not in source.lower()
compose = (root / "docker-compose.yml").read_text(encoding="utf-8")
dockerfile = (root / "Dockerfile").read_text(encoding="utf-8")
docker_workflow_path = root / ".github" / "workflows" / "docker-image.yml"
docker_workflow = docker_workflow_path.read_text(encoding="utf-8") if docker_workflow_path.exists() else ""
assert "while (expected_size == 0 || raw_request.size() < expected_size)" in http_server
assert "ghostscript" in dockerfile
assert "print-smoke.pdf" in docker_workflow if docker_workflow else True
assert "if (options_.redirect_printers && !options_.print_jobs_path.empty())" in (
    root / "src" / "rdp_frame_source.cpp").read_text(encoding="utf-8")
assert "&& user_identity == 0" not in (
    root / "src" / "session_manager.cpp").read_text(encoding="utf-8")
entrypoint = (root / "docker" / "entrypoint.sh").read_text(encoding="utf-8")
assert 'exec "$@"' in entrypoint and "/healthz" in dockerfile
for source in (compose, dockerfile, entrypoint):
    assert "guac" not in source.lower() and "4822" not in source
assert "freerdp3-dev" in dockerfile and "freerdp2" not in dockerfile
assert not (root / "deploy" / "remotelink-guacd.service").exists()
installer = (root / "scripts" / "install-remotelink.sh").read_text(encoding="utf-8")
assert "ghostscript" in installer and "podman" not in installer
assert "ctest --test-dir build --output-on-failure" in dockerfile
if docker_workflow:
    assert "sbom: true" in docker_workflow and "! command -v guacd" in docker_workflow
for page in localized_pages:
    source = page.read_text(encoding="utf-8")
    assert "/i18n.js" in source, f"{page.name} is missing shared i18n"
    for old_brand in ("Remote" + " Gateway", "remote" + "-gateway", "remote" + "_gateway"):
        assert old_brand not in source, f"{page.name} contains the old brand"
for retired_copy in ("连接历史", "VNC 管理", "SSH 设置", "SSH 管理"):
    assert retired_copy not in "\n".join(
        page.read_text(encoding="utf-8") for page in localized_pages
    )
print("web-ui-tests-ok")
