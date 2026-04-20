# Kubernetes-ready application skeleton
FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache curl dumb-init

RUN addgroup -S appuser && adduser -S appuser -G appuser

# Copy only if package.json exists
COPY package*.json ./

# Conditional npm install for development
RUN if [ -f package.json ]; then npm install --omit=dev; fi

ENV NODE_ENV=production \
    LOG_LEVEL=info \
    PORT=3000

USER appuser

HEALTHCHECK --interval=30s --timeout=3s --retries=3 --start-period=10s \
    CMD curl -f http://localhost:3000/health || exit 1

EXPOSE 3000

ENTRYPOINT ["/sbin/dumb-init", "--"]
CMD ["npm", "start"]
