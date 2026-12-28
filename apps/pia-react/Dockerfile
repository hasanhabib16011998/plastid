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
COPY apps/pia-react ./apps/pia-react

EXPOSE 3000

CMD ["npx", "nx", "dev", "pia-react"]

# ── Stage 3: Build standalone production bundle ───────────────────────────────
FROM deps AS builder

WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/pia-react ./apps/pia-react

# NEXT_PUBLIC_* vars must be available at BUILD TIME so Next.js can embed them
# into the client-side bundle. Pass with: --build-arg NEXT_PUBLIC_PAYLOAD_URL=...
ARG NEXT_PUBLIC_PAYLOAD_URL
ENV NEXT_PUBLIC_PAYLOAD_URL=$NEXT_PUBLIC_PAYLOAD_URL

RUN mkdir -p apps/pia-react/public

RUN npx nx build pia-react

# ── Stage 4: Minimal production runtime ───────────────────────────────────────
FROM node:22-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/pia-react/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/pia-react/.next/static ./apps/pia-react/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/pia-react/public ./apps/pia-react/public

USER nextjs

EXPOSE 3000

CMD ["node", "apps/pia-react/server.js"]
