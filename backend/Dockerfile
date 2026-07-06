FROM node:20-alpine

WORKDIR /usr/src/app

# Copy package files first to leverage Docker layer caching
COPY package*.json ./

# Install dependencies cleanly
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Ensure the container runs as a non-root user for security
USER node

EXPOSE 3000

# Healthcheck to verify the API is actually responding
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/health || exit 1

CMD ["node", "index.js"]
