FROM node:22-alpine AS base

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy workspace config and source
COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/plastid-cms ./apps/plastid-cms

EXPOSE 4000

# Run migrations then start dev server
CMD ["sh", "-c", "npx nx run plastid-cms:migrate && npx nx dev plastid-cms"]
