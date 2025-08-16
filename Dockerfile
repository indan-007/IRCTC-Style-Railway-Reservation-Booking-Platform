# Stage 1: Build the application
FROM node:18-alpine AS builder

WORKDIR /usr/src/app

# Copy application dependency manifests
COPY package.json ./
COPY package-lock.json* ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Note: If you had a build step for frontend assets (e.g., with Webpack or Rollup),
# you would run it here. For this project, we are serving files directly.
# RUN npm run build

# Stage 2: Production image
# Use a slim base image for the final container
FROM node:18-alpine

WORKDIR /usr/src/app

# Copy dependency manifests and install only production dependencies
COPY package.json ./
COPY package-lock.json* ./
RUN npm install --omit=dev

# Copy the application code from the builder stage
# This includes backend and frontend files
COPY --from=builder /usr/src/app/backend ./backend
COPY --from=builder /usr/src/app/frontend ./frontend

# Expose the port the app runs on
EXPOSE 3000

# Command to run the application
CMD [ "node", "backend/server.js" ]
