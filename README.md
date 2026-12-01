# Cards Against Manatees

<p align="center">
	<img src="services/frontend/static/manatees-logo.svg" alt="Manatees logo" width="245">
</p>

Yet another Cards Against Humanity Clone—with custom deck builder!

## Current State

Just for playing adhoc games with friends hosted on your local computer.

## Environment Configuration

Create a local `.env` file. Replace placeholders with your own credentials; do not commit secrets.

```dotenv
MANATEES_APP_URL=https://<your-public-frontend-host>
MANATEES_API_URL=https://<your-public-backend-host>
PGPASSWORD=<random/arbitrary-password-for-the-DB>
DATABASE_URL="postgresql://fallon:${PGPASSWORD}@localhost:5432/manatees?schema=app"
MANATEES_AUTH_SECRET=<random/arbitrary-secret-value>
GOOGLE_CLIENT_ID=<your-oauth-client-id>
GOOGLE_CLIENT_SECRET=<your-client-secret>
MANATEES_ALLOW_DEV_LOGINS=false  # set true if you don't want to mess with Google OAuth
```

This project uses Google OAuth the the primary ID provider. For the OAuth redirect URI, register `MANATEES_API_URL` followed by `/auth/google/callback`.

## Run the App

After creating `.env`, build and run the full compose stack:

```sh
just up
```

You will probably need a secure tunnel to expose your local services to the public internet (e.g., `ngrok` or `cloudflared`).

To stop the stack, run `just down`. The database volume is retained.

## Local Development

For local development without tunnels, update `.env` to use `MANATEES_APP_URL=http://localhost:5173` and `MANATEES_API_URL=http://localhost:3456`. You'll probably also want `MANATEES_ALLOW_DEV_LOGINS=true`

First time only:

```sh
just install clean
just db
```

Run each command below in its own terminal:

```sh
just server
```

```sh
just ui
```

## Download/Upload Custom Decks

Download all custom decks in the DB into a JSON file under the git-ignored `db/backups/custom-decks` directory:

```sh
just download-custom-decks
```

Upload the specified filename at `db/backups/custom-decks`:

```sh
just upload-custom-decks custom-decks-2026-11-30-044214.json
```
