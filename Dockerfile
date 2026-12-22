# Stage 1: builder (install production dependencies deterministically)
FROM node:26.15.1-alpine AS builder
WORKDIR /app

# Copy manifest dan lockfile lebih dulu agar Docker layer caching optimal
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy source code setelah instalasi dependensi
COPY . .

# Stage 2: runtime (image akhir kecil dan berjalan sebagai non-root)
FROM node:26.15.1-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/index.js ./index.js

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

CMD ["node", "index.js"]
