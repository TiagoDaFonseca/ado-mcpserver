# Azure DevOps MCP Server - Project Summary

## Overview

This project is a fully functional MCP (Model Context Protocol) server that enables AI assistants like Claude to interact with Azure DevOps through a Personal Access Token (PAT).

## What's Included

✅ **Complete MCP Server Implementation**
- Full TypeScript implementation with proper type safety
- Native MCP protocol support using the official SDK
- Stdio-based transport for seamless integration

✅ **Azure DevOps API Client**
- Complete REST API wrapper for Azure DevOps
- Support for projects, repositories, pipelines, work items, and teams
- Error handling and authentication

✅ **Comprehensive Documentation**
- README.md - Full API documentation and setup guide
- GETTING_STARTED.md - Step-by-step setup instructions
- INTEGRATION.md - Client configuration examples (Claude, Cline, Docker, etc.)
- This file - Project overview

✅ **Production Ready**
- Environment variable configuration
- Input validation and error handling
- TypeScript with strict type checking
- .gitignore for security

## Quick Setup

```bash
# 1. Navigate to project
cd /Users/tiagocunha/Code/projects/ado-mcpserver

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env
# Edit .env with your AZURE_DEVOPS_PAT and AZURE_DEVOPS_ORG

# 4. Build
npm run build

# 5. Test
npm start

# 6. Integrate with Claude Desktop
# See INTEGRATION.md for configuration
```

## Project Structure

```
ado-mcpserver/
├── src/
│   ├── index.ts              # MCP server entry point
│   └── azdo-client.ts        # Azure DevOps API client
├── dist/                     # Compiled JavaScript
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── .env.example              # Environment template
├── .gitignore                # Git ignore rules
├── README.md                 # Complete documentation
├── GETTING_STARTED.md        # Setup guide
├── INTEGRATION.md            # Client integration examples
└── SUMMARY.md                # This file
```

## Available Tools

The MCP server exposes these tools to Claude and other AI assistants:

### Projects
- `list_projects` - List all projects in organization
- `get_project` - Get project details

### Repositories
- `list_repos` - List repositories in a project
- `get_repo` - Get repository details

### Pipelines
- `list_pipelines` - List pipelines in a project
- `get_pipeline` - Get pipeline details

### Work Items
- `list_work_items` - List work items (with WIQL filtering)
- `get_work_item` - Get work item details
- `create_work_item` - Create new work item
- `update_work_item` - Update existing work item

### Teams
- `list_teams` - List teams in a project
- `get_team` - Get team details

## Configuration

### Environment Variables
- `AZURE_DEVOPS_PAT` - Azure DevOps Personal Access Token
- `AZURE_DEVOPS_ORG` - Azure DevOps Organization name

### Create PAT
1. Go to: `https://dev.azure.com/YOUR_ORG/_usersSettings/tokens`
2. Create new token with scopes:
   - Code (Read & Write)
   - Build (Read & Execute)
   - Work Item Tracking (Read & Write)
   - Project & Team (Read)

## Usage Examples

### With Claude Desktop

```json
{
  "mcpServers": {
    "ado": {
      "command": "node",
      "args": ["/Users/tiagocunha/Code/projects/ado-mcpserver/dist/index.js"],
      "env": {
        "AZURE_DEVOPS_PAT": "your_pat_token",
        "AZURE_DEVOPS_ORG": "your_org_name"
      }
    }
  }
}
```

### Direct Command Line

```bash
export AZURE_DEVOPS_PAT="your_pat_token"
export AZURE_DEVOPS_ORG="your_org_name"
npm start
```

### Programmatic Usage

```typescript
import { AzureDevOpsClient } from "./dist/azdo-client.js";

const client = new AzureDevOpsClient("myorg", "mytoken");
const projects = await client.listProjects();
```

## Development

### Build
```bash
npm run build
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Add New Tools
1. Add method to `AzureDevOpsClient` in `src/azdo-client.ts`
2. Add tool definition in `src/index.ts`
3. Add handler in `CallToolRequestSchema` section
4. Rebuild with `npm run build`

## Security Considerations

✅ Environment variables for credentials (not hardcoded)
✅ .gitignore configured for sensitive files
✅ No sensitive data in version control
✅ Uses secure Basic Auth over HTTPS
✅ Requires explicit scopes on PAT

## API Reference

The server implements Azure DevOps REST API v7.0 and v7.1-preview.1.

Documentation: https://docs.microsoft.com/rest/api/azure/devops

## Troubleshooting

### "variables are required" error
- Ensure .env file exists and has both AZURE_DEVOPS_PAT and AZURE_DEVOPS_ORG

### "401 Unauthorized" error
- Check PAT is valid and not expired
- Verify PAT hasn't been revoked

### "403 Forbidden" error
- Regenerate PAT with required scopes

### "404 Not Found" error
- Verify project/resource exists
- Use list commands to check available resources

## Next Steps

1. ✅ Install and test locally
2. ✅ Integrate with Claude Desktop
3. ✅ Explore your Azure DevOps data
4. ✅ Automate tasks with Claude
5. ✅ Extend with custom tools

## Support & Documentation

- **Setup Help**: See GETTING_STARTED.md
- **Integration**: See INTEGRATION.md
- **Full API Docs**: See README.md
- **Azure DevOps Docs**: https://docs.microsoft.com/azure/devops
- **MCP Protocol**: https://modelcontextprotocol.io

## Files Overview

| File | Purpose |
|------|---------|
| src/index.ts | MCP server implementation and tool handlers |
| src/azdo-client.ts | Azure DevOps REST API wrapper |
| package.json | Project dependencies and scripts |
| tsconfig.json | TypeScript compiler configuration |
| .env.example | Template for environment variables |
| README.md | Comprehensive documentation |
| GETTING_STARTED.md | Step-by-step setup guide |
| INTEGRATION.md | Client configuration examples |
| .gitignore | Git ignore rules (includes .env) |

## Commands Summary

```bash
# Install
npm install

# Build
npm run build

# Start
npm start

# Development mode
npm run dev

# Clean
rm -rf dist node_modules
npm install
npm run build
```

## Success Indicators

✅ `npm run build` completes without errors
✅ `npm start` outputs "ADO MCP server started successfully"
✅ Claude Desktop recognizes the MCP server (🔌 icon visible)
✅ Claude can list your Azure DevOps projects
✅ Claude can create and update work items

## Version Information

- Node.js: 18+
- TypeScript: 5.0+
- MCP SDK: 0.6.0+
- Azure DevOps API: v7.0, v7.1-preview.1

---

**Status**: ✅ Ready for Production

This MCP server is fully functional and ready to integrate with Claude Desktop and other AI assistants.
