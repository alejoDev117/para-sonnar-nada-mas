# Use Node.js LTS version as the base image
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Create directory for static files
RUN mkdir -p /app/public/dist

# Copy package files first for better layer caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy the rest of the application code
COPY . .

# Create volume for static files
VOLUME ["/app/public/dist"]

# Expose the port the app runs on
EXPOSE 3005

# Command to run the application in production
CMD ["node", "server.js"]