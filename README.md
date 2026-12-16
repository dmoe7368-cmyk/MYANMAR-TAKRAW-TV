# MYANMAR TAKRAW TV

A free-to-watch sports streaming platform for Myanmar sepak takraw / chinlone coverage.

## Version 1.0 scope
- Public website: Home, Live TV, Replay, Upcoming, Results, About
- Admin area for managing streams and match content
- OBS Studio -> MediaMTX -> HLS playback workflow
- Viewer analytics (live concurrent viewers and website traffic)

## Important rights note
Only ingest, record, retransmit, or publish streams when the event organizer and all relevant rights holders have explicitly authorized it. A publicly viewable Facebook or YouTube Live is not automatically reusable. Prefer a clean authorized feed supplied by the broadcaster. Do not bypass platform access controls or DRM.

## Repository layout
- `frontend/` — Next.js app (starter scaffold)
- `streaming/` — MediaMTX configuration and local streaming notes
- `database/` — database schema draft
- `docs/` — setup and deployment notes

## Getting started
See `docs/installation.md`. This repository is a starter structure; the website pages and production authentication/analytics still need implementation.
