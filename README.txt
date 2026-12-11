ROUTE WEATHER PLANNER - VERCEL VERSION
======================================

  index.html       the planner page
  api/tomtom.js    small server function: adds your TomTom key to traffic requests
  vercel.json      tells Vercel how to serve it

No build step. Weather, routing and maps need no keys.
Traffic uses your TomTom key, which stays secret on Vercel's server.

DEPLOY / UPDATE VIA GITHUB
1. Put index.html, vercel.json, README.txt and the api folder (with tomtom.js
   inside) in the root of your GitHub repository.
2. In Vercel: Add New > Project > import the repository (or it redeploys by
   itself if the project already exists).
3. Framework Preset: Other. Build command and output directory: leave empty.

ADD THE TOMTOM KEY (once)
1. Vercel > your project > Settings > Environment Variables.
2. Key:   TOMTOM_KEY
   Value: your 32-character TomTom key
   Environments: Production (and Preview if you use it).
3. Save, then Deployments > latest deployment > "..." > Redeploy
   (environment variables only take effect on a new deployment).
4. Open the planner: the Traffic box says
   "Traffic key is set on the server - nothing to paste on this device."
   Press "Test key" to confirm.

NEVER put the key in index.html or in GitHub. If the Vercel variable is
missing, the page still works: you can paste a key into the Traffic box on
a device instead, and that device then talks to TomTom directly.

NOTES
- Only the two TomTom traffic services the planner uses are allowed through
  api/tomtom.js, so the function can't be used for anything else.
- Anyone who opens your Vercel link uses your TomTom free allowance when
  they check traffic. Fine for you and friends; keep the link private if
  that ever becomes a concern.
- "My location" and phone GPS work because Vercel serves https.
- QUIT stops all requests, timers, GPS and speech on the page.
