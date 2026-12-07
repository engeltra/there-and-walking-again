# StrideQuest prototype 0.1

Unzip the entire folder. In Terminal type `cd ` (with a trailing space), drag this folder into Terminal, and press Return. Then run:

    python3 -m http.server 8765 --bind 127.0.0.1

Open http://localhost:8765 in Chrome or Edge. Python 3 is required. Alternatively run START.command from Terminal with `bash START.command`.

Try Start demo first. Stop demo before connecting. Close/disconnect the original website and PitPat app, then use the original Connect button below the game. Select your own pad. Keep the physical remote available. Test with an empty belt first.

The original dashboard, packet generation, controls, and heartbeat behavior are retained. treadmill.original.js is an unmodified backup. treadmill.js adds telemetry/disconnection events and an unsupported-browser message. game.js listens without sending commands. Existing controller quirks, including asymmetric speed increments and its visual-only start countdown, remain unchanged; the countdown is NOT a safety delay. Do not treat browser controls as emergency-stop controls.

Journey distance is integrated from reported speed (converted to km/h) only while Running. It is an estimate of belt travel, not proof of footsteps. Four seconds without telemetry freezes game progress; it does not stop the belt. Hiding the page pauses game progress. Returning does not credit time spent hidden. A 500-meter journey persists locally; reset clears it. Demo progress shares this save, so reset after trying demo.

The game never starts, stops, or changes the treadmill automatically. Original dashboard controls still send commands when clicked. Reaching the village, pausing visuals, disconnecting, or closing the page must NOT be assumed to stop the belt.

This is a functional prototype with simple procedural placeholder graphics, not the generated concept art. No external game engine or build tools. Original dashboard CDN dependencies still need internet. Hardware behavior has not been tested here; verify speed and status readings on your BA06-01.

Original project: KeiranY/PitPat-WebBT. Original LICENSE and README retained.
