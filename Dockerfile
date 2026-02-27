FROM node:12 as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN cp .env.development .env.local
ARG ENV_DEPLOY=development
RUN npm run build:$ENV_DEPLOY

FROM node:12 AS production
ENV NODE_ENV=production
WORKDIR /app
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/locales ./locales
COPY --from=builder /app/i18n.json ./i18n.json
COPY --from=builder /app/next.config.js ./next.config.js
COPY --from=builder /app/.next/server/pages ./pages
RUN npm install --production

EXPOSE 3000
CMD npm start