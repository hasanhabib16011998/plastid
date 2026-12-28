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

# ── Stage 3: Build standalone production bundle ───────────────────────────────
FROM deps AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/sun-re ./apps/sun-re

RUN mkdir -p apps/sun-re/public

RUN npx nx build sun-re

# ── Stage 4: Minimal production runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=5174

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/sun-re/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/sun-re/.next/static ./apps/sun-re/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/sun-re/public ./apps/sun-re/public

USER nextjs

EXPOSE 5174

CMD ["node", "apps/sun-re/server.js"]
