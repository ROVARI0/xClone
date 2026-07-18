# syntax=docker/dockerfile:1

##### 1. Dependencies #####
FROM node:22-alpine AS deps
WORKDIR /app
# openssl is required by Prisma's query engine on Alpine
RUN apk add --no-cache openssl
COPY package.json package-lock.json ./
RUN npm ci

##### 2. Build #####
FROM node:22-alpine AS builder
WORKDIR /app
RUN apk add --no-cache openssl
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Prisma needs a DATABASE_URL to be present to run `generate`, but does not
# need to actually reach a database for it.
ENV DATABASE_URL="postgresql://user:password@localhost:5432/db"
RUN npx prisma generate

# Next.js collects anonymous telemetry - disable it in CI/Docker builds
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

##### 3. Runtime #####
FROM node:22-alpine AS runner
WORKDIR /app
RUN apk add --no-cache openssl

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Non-root user
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Standalone server output (created because next.config.ts has output: "standalone")
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Prisma schema + config + migrations (needed at runtime for `prisma migrate deploy`)
# prisma.config.ts is required in Prisma 7 - it's where the datasource URL is read from
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nextjs:nodejs /app/prisma.config.ts ./prisma.config.ts
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/src/generated ./src/generated

# Full node_modules (the Prisma CLI needs several supporting files - engines,
# wasm, etc. - that selective copying misses, and .bin symlinks don't always
# survive a partial COPY)
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules

USER nextjs
EXPOSE 3000

# Sync schema to the database, then start the server.
# NOTE: using `db push` instead of `migrate deploy` because this project has
# no tracked migration history in prisma/migrations (the DB schema appears to
# have been built with `db push` during development, not `migrate dev`).
# We call the real CLI entry file with `node` instead of `npx prisma`.
# Docker's COPY dereferences npm's node_modules/.bin/prisma symlink into a
# plain file, which breaks the CLI's own relative lookup of its .wasm file.
CMD ["sh", "-c", "node node_modules/prisma/build/index.js db push --accept-data-loss && node server.js"]