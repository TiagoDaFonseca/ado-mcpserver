# MCP Client Integration Examples

## Claude Desktop (macOS)

Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ado": {
      "command": "node",
      "args": ["/Users/tiagocunha/Code/projects/ado-mcpserver/dist/index.js"],
      "env": {
        "AZURE_DEVOPS_PAT": "your_pat_token_here",
        "AZURE_DEVOPS_ORG": "your_org_name"
      }
    }
  }
}
```

## Claude Desktop (Windows)

Edit `%AppData%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ado": {
      "command": "node",
      "args": ["C:\\path\\to\\ado-mcpserver\\dist\\index.js"],
      "env": {
        "AZURE_DEVOPS_PAT": "your_pat_token_here",
        "AZURE_DEVOPS_ORG": "your_org_name"
      }
    }
  }
}
```

## Cline / VS Code Extension

Create `.cline/mcp-servers.json` in your project:

```json
{
  "mcpServers": {
    "ado": {
      "command": "node",
      "args": ["/path/to/ado-mcpserver/dist/index.js"],
      "env": {
        "AZURE_DEVOPS_PAT": "your_pat_token_here",
        "AZURE_DEVOPS_ORG": "your_org_name"
      }
    }
  }
}
```

## Direct Process Invocation

```bash
export AZURE_DEVOPS_PAT="your_pat_token"
export AZURE_DEVOPS_ORG="your_org_name"
node /Users/tiagocunha/Code/projects/ado-mcpserver/dist/index.js
```

## Docker Integration

Build a Docker image that includes the MCP server:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
ENV AZURE_DEVOPS_PAT=$AZURE_DEVOPS_PAT
ENV AZURE_DEVOPS_ORG=$AZURE_DEVOPS_ORG
CMD ["node", "dist/index.js"]
```

Run with environment variables:

```bash
docker run -e AZURE_DEVOPS_PAT="token" -e AZURE_DEVOPS_ORG="org" ado-mcp-server
```

## Systemd Service (Linux)

Create `/etc/systemd/system/ado-mcp.service`:

```ini
[Unit]
Description=Azure DevOps MCP Server
After=network.target

[Service]
Type=simple
User=mcp
Environment="AZURE_DEVOPS_PAT=your_pat_token"
Environment="AZURE_DEVOPS_ORG=your_org_name"
ExecStart=/usr/bin/node /opt/ado-mcpserver/dist/index.js
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
sudo systemctl enable ado-mcp
sudo systemctl start ado-mcp
```
