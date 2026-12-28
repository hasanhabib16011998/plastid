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
COPY apps/plastid-cms ./apps/plastid-cms

EXPOSE 4000

CMD ["npx", "nx", "dev", "plastid-cms"]

# ── Stage 3: Build standalone production bundle ───────────────────────────────
FROM deps AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/plastid-cms ./apps/plastid-cms

# Ensure public directory exists for copy stage
RUN mkdir -p apps/plastid-cms/public

RUN npx nx build plastid-cms

# ── Stage 4: Minimal production runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=4000

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/plastid-cms/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/plastid-cms/.next/static ./apps/plastid-cms/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/plastid-cms/public ./apps/plastid-cms/public

USER nextjs

EXPOSE 4000

CMD ["node", "apps/plastid-cms/server.js"]
