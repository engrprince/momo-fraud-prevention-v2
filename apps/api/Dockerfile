FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/package.json
RUN npm install --omit=dev --workspaces=false

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY apps/api ./apps/api
COPY packages ./packages
COPY prisma ./prisma
WORKDIR /app/apps/api
EXPOSE 4000
CMD ["node", "--experimental-strip-types", "src/server.ts"]
