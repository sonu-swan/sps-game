FROM node:20-alpine

# Install build deps for better-sqlite3
RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# SQLite DB will be written here at runtime
# Note: Cloud Run is stateless - for persistent storage use Cloud SQL or mount a volume
# For demo/testing this works fine within a session

EXPOSE 3000
CMD ["node", "server.js"]
