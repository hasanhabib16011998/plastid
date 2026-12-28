# ── Stage 1: Install dependencies ─────────────────────────────────────────────
FROM node:22-alpine AS deps

RUN apk add --no-cache libc6-compat

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ── Stage 2: Development ──────────────────────────────────────────────────────
FROM deps AS dev

WORKDIR /app

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/sun-re ./apps/sun-re

EXPOSE 5174

CMD ["npx", "nx", "dev", "sun-re"]

# ── Stage 3: Build Vite production bundle ─────────────────────────────────────
FROM deps AS builder

WORKDIR /app

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/sun-re ./apps/sun-re

RUN npx nx build sun-re

# ── Stage 4: Production preview runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json /app/nx.json /app/tsconfig.base.json ./
COPY --from=builder /app/apps/sun-re/dist ./apps/sun-re/dist
COPY --from=builder /app/apps/sun-re/project.json /app/apps/sun-re/vite.config.js ./apps/sun-re/

EXPOSE 5174

CMD ["npx", "nx", "preview", "sun-re"]
