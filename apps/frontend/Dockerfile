FROM node:20-alpine AS builder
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

# Build frontend
RUN pnpm --filter frontend build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/apps/frontend/dist /usr/share/nginx/html
COPY apps/frontend/nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
