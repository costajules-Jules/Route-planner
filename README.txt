ROUTE WEATHER PLANNER - VERCEL VERSION
======================================

This folder is a plain static site. No build step, no server code, no API keys.

  index.html    the planner page
  vercel.json   tells Vercel to serve it as-is

DEPLOY VIA GITHUB (same as your other Vercel projects)
1. Make a new GitHub repository, e.g. "route-weather-planner".
2. Upload index.html, vercel.json and this README to the repository root.
3. In Vercel: Add New > Project > import that repository.
4. Framework Preset: Other.  Build command: leave empty.  Output directory: leave empty.
5. Click Deploy. The planner opens at https://<project-name>.vercel.app/

DEPLOY WITH THE VERCEL COMMAND LINE (alternative)
  npm i -g vercel
  cd route-weather-planner-vercel
  vercel --prod

UPDATING LATER
Replace index.html in the GitHub repository with a newer route-planner.html
(rename it to index.html). Vercel redeploys automatically.

NOTES
- "My location" works on Vercel because the site is https.
- QUIT stops all requests, timers and speech on the page. There is no server
  to stop on Vercel - that part only applies to the local batch-file version.
- Saved start/end points are kept per browser, so the phone and laptop each
  remember their own last trip.
