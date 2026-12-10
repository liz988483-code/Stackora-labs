# Stackora Labs

Portfolio website for Elizabeth Maina, with a Next.js frontend and a small Express API for project data.

## Requirements

- Node.js 20.9 or newer (required by the installed Next.js version)
- npm

## Run locally

Install each app's dependencies:

```bash
cd frontend
npm install
cd ../backend
npm install
```

In PowerShell, use `npm.cmd` if the `npm` command is blocked by your script execution policy.

Run the frontend from the repository root:

```bash
npm run dev
```

The website runs at `http://localhost:3000`. To use live project data from the API, start the backend in a second terminal:

```bash
npm run dev:backend
```

The API runs at `http://localhost:4000`. The frontend has built-in project data as a fallback, so it can also run without the API.

## Configuration

The backend reads `PORT` (defaults to `4000`) and `FRONTEND_URL` (defaults to `http://localhost:3000`) from its environment. The frontend reads `API_URL` (defaults to `http://localhost:4000`). Set `API_URL` in the frontend server environment to the deployed backend URL when hosting the apps separately.

Contact inquiries are prepared in the visitor's email app or WhatsApp. Visitors review and send the message in that app; the website does not store or send inquiries itself.

## Useful commands

Run from the repository root:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the frontend development server |
| `npm run dev:backend` | Start the backend development server |
| `npm run build` | Build both applications |
| `npm run lint` | Lint the frontend |

Each application has its own `package-lock.json`. Install dependencies in `frontend/` and `backend/` independently.
