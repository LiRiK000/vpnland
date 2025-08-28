FROM node:20-alpine AS base
WORKDIR /app

# Install pnpm
RUN corepack enable

# Copy workspace files
COPY package.json ./
COPY pnpm-lock.yaml* ./
COPY pnpm-workspace.yaml ./

# Copy apps
COPY apps/ ./apps/

# Install dependencies
RUN pnpm install --no-frozen-lockfile

# Build backend
RUN pnpm --filter backend build

EXPOSE 3001

CMD ["pnpm", "--filter", "backend", "start"]
