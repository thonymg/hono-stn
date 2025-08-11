# Use Node.js LTS version
FROM node:20-alpine AS base

# Install pnpm
RUN npm install -g pnpm

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install all dependencies (including devDependencies for build)
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the application
RUN pnpm build

# Production stage
FROM node:20-alpine AS production

# Install pnpm and curl
RUN apk add --no-cache curl && npm install -g pnpm tsx

# Set working directory
WORKDIR /app

# Copy everything needed
COPY package.json pnpm-lock.yaml ./
COPY --from=base /app/dist ./dist
COPY --from=base /app/src ./src
COPY --from=base /app/drizzle.config.ts ./
COPY --from=base /app/tsconfig.json ./

# Install ALL dependencies (dev + prod)
RUN pnpm install --frozen-lockfile

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S hono -u 1001 -G nodejs && \
    mkdir -p /app/data && \
    chown -R hono:nodejs /app

# Switch to non-root user
USER hono

# Expose port
EXPOSE 9999

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:9999/ || exit 1

# Start with deployment using npx
CMD ["sh", "-c", "echo '🚀 Starting...' && node ./dist/src/index.js & sleep 5 && echo '📊 Migrations...' && npx drizzle-kit push && echo '👥 Users...' && pnpm seed && echo '💬 Messages...' && tsx src/db/seed-messages.ts && echo '✅ Ready!' && wait"]