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
COPY apps/ankur-labs ./apps/ankur-labs

EXPOSE 3002

CMD ["npx", "nx", "dev", "ankur-labs"]

# ── Stage 3: Build standalone production bundle ───────────────────────────────
FROM deps AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/ankur-labs ./apps/ankur-labs

RUN mkdir -p apps/ankur-labs/public

RUN npx nx build ankur-labs

# ── Stage 4: Minimal production runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3002

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/ankur-labs/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/ankur-labs/.next/static ./apps/ankur-labs/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/ankur-labs/public ./apps/ankur-labs/public

USER nextjs

EXPOSE 3002

CMD ["node", "apps/ankur-labs/server.js"]
