# ==================
# Builder
# ==================
FROM node:22-alpine AS builder

ENV CI=true

RUN corepack enable
RUN corepack prepare pnpm@11.2.2 --activate

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .

RUN pnpm build

# ==================
# Production
# ==================
FROM node:22-alpine

ENV CI=true

RUN corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install \
    --prod \
    --frozen-lockfile \
    --ignore-scripts

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["pnpm", "start:prod"]