# Architecture

OBS (authorized video source captured/received) -> RTMP ingest -> MediaMTX -> HLS -> website player.

The first milestone is local single-channel testing. Production scale requires a hosted ingest server and CDN; a home PC should not be treated as a reliable public streaming origin.
