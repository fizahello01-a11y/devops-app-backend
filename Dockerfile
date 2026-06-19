# ── Stage 1: Install dependencies ─────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app

# Copy only package files first (better layer caching)
COPY package*.json ./

# Install only production dependencies, clean cache
RUN npm ci --only=production && npm cache clean --force

# ── Stage 2: Production image ──────────────────────────────
FROM node:20-alpine AS production
WORKDIR /app

# Security: run as non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Copy only production node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY src ./src
COPY package*.json ./

# Switch to non-root user
USER nodejs

EXPOSE 5000

CMD ["node", "src/server.js"]
