# Use Node.js 18 LTS as base image
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install pnpm globally and install dependencies
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Set environment to production for build
ENV NODE_ENV=production

# Build the application
RUN pnpm run build

# Expose port (default Express port)
EXPOSE 5000

# Start the application
CMD ["node", "dist/server.js"]
