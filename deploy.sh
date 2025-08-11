#!/bin/bash

# Build and start containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d

# Wait for app to be ready
echo "Waiting for app to start..."
sleep 10

# Run database migrations
# docker-compose exec app pnpm drizzle-kit push

# Seed data (optional)
docker-compose exec app pnpm seed
docker-compose exec app tsx src/db/seed-messages.ts

echo "Deployment complete!"
echo "API available at: http://localhost:9999"
echo "Documentation at: http://localhost:9999/reference"
