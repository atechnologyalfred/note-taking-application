# Note Taking Application

A full-stack MERN application for creating and managing personal notes, with role-based user and admin areas and a conversation API for user support.

## Live deployment

- **Frontend:** https://note-taking-app-ochre-three.vercel.app/
- **Backend:** https://note-taking-application-yuva.onrender.com
- **Interactive API documentation:** https://note-taking-application-yuva.onrender.com/docs
- **OpenAPI specification:** https://note-taking-application-yuva.onrender.com/openapi.json

## Features

- Register and log in with email and password.
- Create, view, update, and delete notes.
- Optionally attach an image to a note; uploads are stored with Cloudinary.
- Keep each user's notes associated with their account.
- Send messages from a user account and view conversations from an admin account.
- Protect API routes with JWT authentication and user/admin role checks.
- Browse the backend API documentation with Swagger UI.

## Technology

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens and bcrypt
- **Image storage:** Cloudinary
- **Rate limiting:** Upstash Redis
- **API documentation:** OpenAPI 3 and Swagger UI

## Repository layout

```text
.
├── backend/
│   ├── config/       # Database, Cloudinary, and Upstash configuration
│   ├── controllers/  # Authentication, notes, messaging, and uploads
│   ├── middleware/   # Authentication, role checks, and rate limiting
│   ├── model/        # Mongoose models
│   ├── routes/       # Express API routes
│   ├── server.js
│   └── swagger.js    # OpenAPI specification
└── frontend/
    ├── context/      # Authentication state
    └── src/          # React pages, components, layouts, and API client
```

## Prerequisites

- Node.js and npm
- A MongoDB connection string
- Upstash Redis credentials for the API rate limiter
- Cloudinary credentials if you want to upload note images

## Local development

Install dependencies and run the backend and frontend in separate terminals.

### 1. Configure the backend

Create `backend/.env` with the following variables:

```dotenv
PORT=5001
FRONTEND_URL=http://localhost:5173
MONGODB_CONNECTION=<your-mongodb-connection-string>
JWT_SECRET=<a-long-random-secret>
UPSTASH_REDIS_REST_URL=<your-upstash-rest-url>
UPSTASH_REDIS_REST_TOKEN=<your-upstash-rest-token>

# Needed for note image uploads
CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
```

Keep credentials private; do not commit `.env` files.

From the repository root:

```sh
cd backend
npm install
npm start
```

The API will listen on port `5001` with the configuration above.

### 2. Run the frontend

In a second terminal, from the repository root:

```sh
cd frontend
npm install
npm run dev
```

Vite serves the frontend at `http://localhost:5173` by default. The Axios clients read their base URLs from `VITE_NOTE_API` and `VITE_AUTH_API`.

Create `frontend/.env` for the deployed backend:

```dotenv
VITE_NOTE_API=https://note-taking-application-yuva.onrender.com/api/v1
VITE_AUTH_API=https://note-taking-application-yuva.onrender.com/api/v1/auth
```

## API documentation

Production API documentation:

- https://note-taking-application-yuva.onrender.com/docs
- https://note-taking-application-yuva.onrender.com/openapi.json

When the backend is running, open:

- `http://localhost:5001/` — redirects to Swagger UI.
- `http://localhost:5001/docs` — interactive API documentation.
- `http://localhost:5001/openapi.json` — raw OpenAPI specification.

Protected endpoints require a bearer JWT. Log in using the authentication endpoint, then use the returned token in Swagger UI's **Authorize** dialog or send it as `Authorization: Bearer <token>`.

### API routes

All API routes use the `/api/v1` prefix.

| Method   | Route                            | Access |
| -------- | -------------------------------- | ------ |
| `POST`   | `/auth/register`                 | Public |
| `POST`   | `/auth/login`                    | Public |
| `POST`   | `/create-note`                   | User   |
| `GET`    | `/my-notes`                      | User   |
| `GET`    | `/my-note/:id`                   | User   |
| `PUT`    | `/update-note/:id`               | User   |
| `DELETE` | `/delete-note/:id`               | User   |
| `POST`   | `/user/send-message`             | User   |
| `GET`    | `/user/view-message/:id`         | User   |
| `GET`    | `/admin/conversations`           | Admin  |
| `GET`    | `/admin/conversation/:id`        | Admin  |
| `POST`   | `/admin/conversations/:id/reply` | Admin  |

Note creation accepts `multipart/form-data` with `title` and `content`; `image` is optional.

## Accounts and roles

Public registration creates a standard `user` account. Admin access is role-protected and is not selectable through the registration form; provision admin accounts through a trusted administrative process rather than exposing role assignment to public registration.

## Build and checks

From `frontend/`:

```sh
npm run lint
npm run build
npm run preview
```

The backend's current `test` script is a placeholder; no automated backend test suite is configured yet.

## Deployment notes

- The frontend is deployed on Vercel at https://note-taking-app-ochre-three.vercel.app/
- The backend is deployed on Render at https://note-taking-application-yuva.onrender.com
- Deploy the backend and frontend as separate services or apps.
- Set the backend environment variables in the hosting provider. Configure `FRONTEND_URL` to the deployed frontend's exact origin.
- Set `PORT` through the backend host's environment; for local development it must match the port in the frontend API base URL.
- Set `VITE_NOTE_API` and `VITE_AUTH_API` in Vercel to the deployed backend URLs shown above.
- For a Render backend deployment, visiting the service base URL opens Swagger UI via the `/` redirect.
- Use a persistent MongoDB service and valid Upstash and Cloudinary credentials for the corresponding features.

## Current limitation

The backend exposes an admin reply endpoint at `/api/v1/admin/conversations/:id/reply`. The current frontend conversation composer posts to the user message endpoint instead, so the admin reply UI needs to be connected to the admin reply route before replies will work from that screen.
