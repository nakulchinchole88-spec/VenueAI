# Stage 1: Build the React Application
FROM node:20-alpine as build

WORKDIR /app

# Copy dependency definitions
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci

# Copy all files
COPY . .

# Build the project for production
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Remove default Nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy the custom Nginx configuration for SPA routing & Cloud Run Port
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the Vite build output from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run defaults to Port 8080.
EXPOSE 8080

# Start Nginx safely
CMD ["nginx", "-g", "daemon off;"]
