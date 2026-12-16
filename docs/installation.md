# Local installation (Windows)

## Requirements
- Node.js LTS
- Git
- Visual Studio Code
- OBS Studio
- MediaMTX (download the Windows release from its official project page)

## Frontend
Open a terminal in the repository:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Streaming test
1. Download MediaMTX from https://github.com/bluenviron/mediamtx/releases
2. Run it with the configuration in `streaming/mediamtx.yml` (follow the official docs for the correct working directory/config flag).
3. In OBS, set a custom RTMP server to `rtmp://127.0.0.1:1935` and stream key to `takraw-live`.
4. HLS test URL: `http://127.0.0.1:8888/takraw-live/index.m3u8`

## Before public launch
- Add real admin authentication and authorization.
- Add database migrations and row-level security policies.
- Add viewer heartbeat tracking with privacy-conscious session identifiers.
- Protect stream playback with signed tokens where appropriate.
- Configure HTTPS, firewall rules, backups, monitoring and CDN delivery.
- Confirm written retransmission rights for every stream and replay.
