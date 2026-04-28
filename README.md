# Paragon System Flow Implementation

This repository now contains a minimal client/server implementation of the authentication and role-routing flow you described:

- Browser bootstraps at `client/src/main.jsx`.
- Routes defined in `client/src/App.jsx`.
- `RouteGuard` uses localStorage `session` role checks.
- Head Admin login posts to `/api/head-admin/profile/login`.
- Admin/Manager Google flow resolves Google user info then posts to `/api/head-admin/users/login`.
- Express mounts `/api` routers for head-admin/admin/manager in `server/src/api/index.js`.
- Head-admin and Google login handlers validate users, return session data, and activate approved users.
- In production, Express serves `client/dist` assets.

## Run

```bash
# server
node server/src/index.js
```

The front-end files are provided for integration into your build (e.g., Vite/React tooling).
