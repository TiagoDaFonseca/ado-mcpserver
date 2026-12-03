#!/bin/bash

# Azure DevOps MCP Server Wrapper
# This wrapper ensures the server starts correctly with Pi

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Use full path to node
NODE_PATH="/opt/homebrew/bin/node"

# Start the MCP server
exec "$NODE_PATH" "$SCRIPT_DIR/dist/index.js"
