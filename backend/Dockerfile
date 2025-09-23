# Use a Node.js base image
#FROM node:18-alpine

# Set the working directory
#WORKDIR /app

# Copy package.json and package-lock.json
#COPY package*.json ./

# Install dependencies
#RUN npm install

# Copy the rest of your application code
#COPY . .

# Expose the port your app runs on
#EXPOSE 5000

# Start the application
#CMD ["node", "server.js"]

# Use a Node.js base image
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of your application code
COPY . .

# Create a script to handle secrets
RUN echo '#!/bin/sh' > /app/start.sh && \
    echo 'if [ -f /secrets/db-user ]; then export DB_USER=$(cat /secrets/db-user); fi' >> /app/start.sh && \
    echo 'if [ -f /secrets/db-password ]; then export DB_PASSWORD=$(cat /secrets/db-password); fi' >> /app/start.sh && \
    echo 'node server.js' >> /app/start.sh && \
    chmod +x /app/start.sh

# Expose the port your app runs on
EXPOSE 5000

# Start the application
CMD ["/app/start.sh"]