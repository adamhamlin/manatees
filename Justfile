set dotenv-load

default:
  just --list

# Start all (or select) applications services
up *services:
  docker compose up --build --wait {{services}}

# Stop all (or select) applications services
down *services:
  docker compose down {{services}}

# Restart all (or select) application services
restart *services:
  just down {{services}}
  just up {{services}}

# Open a PSQL shell for the DB
psql:
    PGOPTIONS=--search_path=app psql -h localhost -d manatees -U fallon

# Start up the database
db:
  just up db

# (Re)start + seed the database
db-nuclear:
  just down db -v
  just up db
  just backend npx prisma migrate dev
  just backend npx prisma db seed

# Reset database to initial state
resetdb:
  just backend npx prisma migrate reset --force

# Start the backend server in development mode
server:
  MANATEES_SERVER_FLAGS="--watch" just backend npm start

# Run the frontend application in develeopment mode
ui:
  just frontend npm run dev

# Install all npm workspaces using the provided "mode"
[arg("mode", pattern='normal|clean|clean_no_cache')]
install mode='normal':
  if [ "{{mode}}" = "clean_no_cache" ]; then npm cache clean --force; fi
  if [ "{{mode}}" = "normal" ]; then npm i --package-lock; else npm ci; fi
  just backend npm run generate

# Fix fixable things
fix:
  npm run fix

# Export custom decks to a timestamped backup
download-custom-decks:
  just backend npx ts-node prisma/export/index.ts

# Import a custom deck backup by filename
[positional-arguments]
upload-custom-decks filename:
  just backend npx ts-node prisma/seed/index.ts --filename "$1"

# Run checks/validations
check:
  just shared npm run check
  just backend npm run check
  just frontend npm run check

# Run a command in frontend directory
[working-directory: './services/frontend']
[positional-arguments]
frontend *cmd:
  @"$@"

# Run a command in backend directory
[working-directory: './services/backend']
[positional-arguments]
backend *cmd:
  @"$@"

# Run a command in shared directory
[working-directory: './services/shared']
[positional-arguments]
shared *cmd:
  @"$@"

# Create a secure tunnel for exposing publicly
tunnel:
  cloudflared tunnel run ${CLOUDFLARE_TUNNEL_NAME}

