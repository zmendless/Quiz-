#!/bin/sh
# Serves the quiz on localhost so Chrome remembers the microphone permission, then opens it.
cd "$(dirname "$0")" || exit 1
page=index.html
[ -f import.html ] && page=import.html
(sleep 1; google-chrome "http://localhost:8791/$page") &
exec python3 -m http.server 8791 --bind 127.0.0.1
