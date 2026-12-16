# Streaming

Local proof-of-concept flow:

1. Run MediaMTX using `mediamtx.yml`.
2. In OBS, publish to `rtmp://127.0.0.1:1935/takraw-live`.
3. Test HLS playback at `http://127.0.0.1:8888/takraw-live/index.m3u8`.

Use only authorized sources. This starter setup is for local testing; do not expose RTMP/HLS ports publicly without firewalling, authentication, TLS/reverse proxy and a deployment plan. For production, use a CDN for viewer delivery.
