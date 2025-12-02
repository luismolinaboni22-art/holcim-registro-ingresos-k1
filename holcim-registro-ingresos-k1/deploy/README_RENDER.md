Render quick steps:
- Backend: Root directory = backend, Build = npm install, Start = node server.js
- Add persistent disk for SQLite (mount to /opt/render/project/src)
- Frontend: Root directory = frontend, Build = npm install && npm run build, Publish = build
- Set env JWT_SECRET in backend environment variables
