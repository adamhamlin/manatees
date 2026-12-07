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
MANATEES_AUTH_SECRET=<random/arbitrary-secret-value>
GOOGLE_CLIENT_ID=<your-oauth-client-id>
GOOGLE_CLIENT_SECRET=<your-client-secret>
MANATEES_ALLOW_DEV_LOGINS=false  # set true if you don't want to mess with Google OAuth
MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS=false # set true to exercise full game flows by yourself (winning cards selected at random)
```

This project uses Google OAuth the the primary ID provider. For the OAuth redirect URI, register `MANATEES_API_URL` followed by `/auth/google/callback`.

## Run the App

After creating `.env`, build and run the full compose stack:

```sh
just up
```

You will probably need a secure tunnel or similar to expose your local services to the public internet (e.g., `ngrok` or `cloudflared`).

To stop the stack, run `just down`. The database volume is retained.

## Local Development

Run the frontend/backend and watch for changes—with or without public URLs

First time only:

```sh
just install clean
```

Choose one of the folloing:

```sh
# With public URLs
just dev
```

or

```sh
# Without public URLs
# Access the app at http://localhost:5173
just local
```

### Card Preview

Visit `/card-preview` to view and develop style changes for card display, et al. You can experiment with font sizes, overflow, logo SVGs, etc.

## Download/Upload Custom Decks

Download all custom decks in the DB into a JSON file under the git-ignored `db/backups/custom-decks` directory:

```sh
just download-custom-decks
```

Upload the specified filename at `db/backups/custom-decks`:

```sh
just upload-custom-decks custom-decks-2026-11-30-044214.json
```
