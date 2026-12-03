#!/bin/zsh
cd "$(dirname "$0")"
PORT=5500
if ! lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  /usr/bin/python3 -m http.server $PORT --bind 127.0.0.1 >/tmp/beyondreel-local.log 2>&1 &
  sleep 0.6
fi
open "http://127.0.0.1:${PORT}/?v=books9"
echo "Serving Beyondreel at http://127.0.0.1:${PORT}/"
echo "Leave this window open while you browse. Press Ctrl+C to stop."
# Keep terminal attached to a foreground server if background one wasn't running
if ! lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  /usr/bin/python3 -m http.server $PORT --bind 127.0.0.1
else
  tail -f /tmp/beyondreel-local.log
fi
