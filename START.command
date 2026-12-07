#!/bin/bash
cd "$(dirname "$0")"
if ! command -v python3 >/dev/null 2>&1; then
 echo "Python 3 is required to run the local web server."
 read -r -p "Press Return to close."
 exit 1
fi
echo "Open http://localhost:8765 in Chrome or Edge. Keep this window open. Ctrl+C stops the server."
python3 -m http.server 8765 --bind 127.0.0.1
