#==============================================
# Stage 1: Build React Application
#==============================================
FROM node:22-alpine AS build

WORKDIR /app

# Copy dependencies definitions
COPY package*.json ./

RUN npm ci

# Copy application source
COPY . .

# Build production application
RUN npm run build

#==============================================
# Stage 2: Production Nginx Server
#==============================================

FROM nginx:alpine AS production

# Copy production build from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Expose Http Port
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]