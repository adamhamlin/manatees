FROM node:24-bookworm-slim

WORKDIR /app

COPY . .
RUN HUSKY=0 npm ci --include-workspace-root --workspace @manatees/frontend --workspace @manatees/shared

ARG MANATEES_API_URL
ARG MANATEES_APP_URL
ARG MANATEES_ALLOW_DEV_LOGINS
ARG MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS
RUN npm run build --workspace @manatees/frontend

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=5173

CMD ["node", "services/frontend/build/index.js"]