# Use official Node.js image
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy app files
COPY . .

# Expose port
EXPOSE 5009
ENV MONGODB_URI="mongodb://localhost:27017/integration_backend"

# Start the app
CMD ["npm", "start"]
