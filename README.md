# There and Walking Again
A 25:1 walking journey built on KeiranY/PitPat-WebBT. Original Bluetooth/controller code and LICENSE retained. New journey code is also released under the Unlicense. Third-party map artwork is NOT covered by that license.

## Run
Use Chrome or Edge. Run `python3 -m http.server 8765 --bind 127.0.0.1` in this folder, then open http://localhost:8765. Close other treadmill controllers first. Use the physical remote for safety. The map layer only reads telemetry; original controls below can move the belt.

## GitHub Pages
Upload the CONTENTS of this folder to a public repository (not the containing folder). Settings > Pages > Deploy from a branch > main > /(root) > Save. Open the HTTPS Pages URL in Chrome or Edge. Do not upload private saves or copyrighted map images without permission. The public package omits map.webp: select your personal map image using the page's map picker. The picker stores the image locally in IndexedDB, never uploads it. Use the exact supplied map aspect ratio for alignment.

## Distance accounting
967 story miles / 25 = 38.68 real miles. Reads positive deltas from the upstream parsed belt distance counter, converts reported miles/km to meters, and saves locally. First packet after connection/import/reset establishes a baseline, so previous belt sessions are not double counted. Negative resets, unit changes, gaps >=10 seconds, and implausible jumps are excluded. Small telemetry quantization errors remain possible. Counter behavior and units require hardware validation. No distance is credited while the page is closed/disconnected. This is not a lifetime counter on the pad.

Save export/import moves progress between browsers/origins. Existing prototype speed-estimated progress is not auto-imported. Multiple tabs can conflict: keep one tab open. Map route is manually traced from the supplied blue line; progress is uniform along pixel arc length, not verified geographic segment distances. Endpoint is exact total; intermediate landmark mileage is approximate.

## Tests
JS syntax checked with node --check. Hardware and browser rendering must be tested locally. No claim of GitHub deployment.

## Configurable scale
Scale defaults to 25:1 and accepts 1 through 1000 in 0.1 increments. Stored separately from real meters. Changing scale retroactively recalculates all map progress without changing walking distance. Reset clears distance but retains scale. Version 2 exports include scale; version 1 saves remain importable and keep the current scale. Keep the same browser and localhost port to retain existing storage.
