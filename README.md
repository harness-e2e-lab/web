# web

A tiny web app for end-to-end tests of the ai-harness; it calls `api`.
It holds toy code only.

`npm start` serves a page on `PORT` (default 3000) that previews a slug, saves items and lists them.
The page calls `/api/...`, which the server forwards to the API at `HARNESS_TARGET_API_URL` (set by acceptance runs), or `API_URL` for local use.
