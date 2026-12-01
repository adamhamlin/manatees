FROM node:24-bookworm-slim

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

COPY . .
RUN HUSKY=0 npm ci --include-workspace-root --workspace @manatees/backend --workspace @manatees/shared \
    && npm run generate --workspace @manatees/backend