#!/bin/zsh
cd -- "${0:A:h}" || exit 1
if ! command -v python3 >/dev/null; then
  open MazeLab-Apple-Dark.html
  exit
fi
exec python3 - <<'PY'
import http.server,webbrowser
class Local(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        if self.path.split('?')[0] not in ('/', '/MazeLab-Apple-Dark.html'):
            return self.send_error(404)
        self.path='/MazeLab-Apple-Dark.html'
        return super().send_head()
with http.server.ThreadingHTTPServer(('127.0.0.1',0),Local) as server:
    url='http://127.0.0.1:%d/MazeLab-Apple-Dark.html'%server.server_port
    print(url,'  Ctrl+C 停止服务',flush=True)
    webbrowser.open(url)
    try: server.serve_forever()
    except KeyboardInterrupt: pass
PY
