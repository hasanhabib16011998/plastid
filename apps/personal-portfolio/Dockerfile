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
COPY apps/personal-portfolio ./apps/personal-portfolio

EXPOSE 3001

CMD ["npx", "nx", "dev", "personal-portfolio"]

# ── Stage 3: Build standalone production bundle ───────────────────────────────
FROM deps AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/personal-portfolio ./apps/personal-portfolio

RUN mkdir -p apps/personal-portfolio/public

RUN npx nx build personal-portfolio

# ── Stage 4: Minimal production runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3001

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/personal-portfolio/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/personal-portfolio/.next/static ./apps/personal-portfolio/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/personal-portfolio/public ./apps/personal-portfolio/public

USER nextjs

EXPOSE 3001

CMD ["node", "apps/personal-portfolio/server.js"]
