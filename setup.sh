#!/bin/bash

# Azure DevOps MCP Server - Quick Start Script

echo "=== Azure DevOps MCP Server Setup ==="
echo

# Check if .env file exists
if [ ! -f .env ]; then
  echo "Creating .env file from template..."
  cp .env.example .env
  echo "⚠️  Please edit .env and add your Azure DevOps credentials:"
  echo "   - ADO_PAT: Your Personal Access Token"
  echo "   - ADO_ORG_NAME: Your organization name"
  echo
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
  echo
fi

# Build the project
echo "Building TypeScript..."
npm run build
echo "✅ Build complete!"
echo

echo "=== Setup Complete ==="
echo
echo "To start the server, run:"
echo "  npm start"
echo
echo "For development with auto-reload:"
echo "  npm run dev"
