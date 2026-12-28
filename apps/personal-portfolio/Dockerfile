FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY nx.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/personal-portfolio ./apps/personal-portfolio

EXPOSE 3001

CMD ["npx", "nx", "dev", "personal-portfolio"]
