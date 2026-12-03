# Quick Reference Guide

## 1-Minute Setup

```bash
cd /Users/tiagocunha/Code/projects/ado-mcpserver
cp .env.example .env
# Edit .env with your PAT and org name
npm install && npm run build && npm start
```

## For Claude Desktop Users

**macOS:**
1. Edit: `~/Library/Application\ Support/Claude/claude_desktop_config.json`
2. Add this JSON (merge with existing content):
```json
{
  "mcpServers": {
    "ado": {
      "command": "node",
      "args": ["/Users/tiagocunha/Code/projects/ado-mcpserver/dist/index.js"],
      "env": {
        "ADO_PAT": "your_pat_here",
        "ADO_ORG_NAME": "your_org_here"
      }
    }
  }
}
```
3. Restart Claude Desktop

**Windows:**
1. Edit: `%AppData%\Claude\claude_desktop_config.json`
2. Use same JSON as above, adjust path to Windows format

## Environment Variables

```bash
# Required
ADO_PAT=your_personal_access_token
ADO_ORG_NAME=your_organization_name

# How to find org name:
# From URL: https://dev.azure.com/YOUR_ORG/PROJECT
# YOUR_ORG is your organization name

# How to get PAT:
# 1. Go to: https://dev.azure.com/YOUR_ORG/_usersSettings/tokens
# 2. Click "New Token"
# 3. Grant scopes: Code, Build, Work Item Tracking, Project & Team
# 4. Copy token immediately
```

## Available Commands for Claude

```
"List my projects"
"Show repositories in MyProject"
"List pipelines"
"Get work item #123"
"Create a bug titled 'Button broken'"
"Update task #456 to Done"
"Show team members"
"Find all active bugs"
```

## Commands You Can Run

```bash
npm install      # Install dependencies
npm run build    # Compile TypeScript
npm run dev      # Development mode (auto-reload)
npm start        # Start the server
```

## File Structure

```
ado-mcpserver/
├── src/index.ts              ← MCP server code
├── src/azdo-client.ts        ← API client code
├── dist/                     ← Compiled output (auto-generated)
├── package.json
├── .env                      ← Your credentials (create from .env.example)
└── .env.example              ← Template
```

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| "variables are required" | Check .env file exists and has both values |
| "401 Unauthorized" | Verify PAT is valid, check expiration |
| "403 Forbidden" | PAT needs more scopes, regenerate it |
| "404 Not Found" | Project doesn't exist, check project name |
| Claude doesn't see server | Restart Claude Desktop after config change |

## API Endpoints Supported

| Resource | Methods |
|----------|---------|
| Projects | List, Get |
| Repositories | List, Get |
| Pipelines | List, Get |
| Work Items | List, Get, Create, Update |
| Teams | List, Get |

## Security Checklist

- [ ] Never commit .env to git
- [ ] Use strong, unique PAT
- [ ] Rotate PAT every 90 days
- [ ] Use minimal scopes needed
- [ ] Keep Node.js updated

## Need Help?

1. **Setup Issues?** → Read GETTING_STARTED.md
2. **Claude Integration?** → Read INTEGRATION.md
3. **API Questions?** → Read README.md
4. **Azure DevOps Help?** → https://docs.microsoft.com/azure/devops

## Status Check

```bash
# Test if server can start
npm start
# Should print: ADO MCP server started successfully

# Test if credentials work
export AZURE_DEVOPS_PAT="your_token"
export AZURE_DEVOPS_ORG="your_org"
npm start
# If it starts, credentials are valid
```

## Common First Commands with Claude

> "List all my Azure DevOps projects"

> "In project 'MyProject', show me all repositories"

> "What are all the active bugs in MyProject?"

> "Create a new bug in MyProject titled 'UI Bug' with description 'Button not working'"

> "Show me work item #42"

---

**Next Steps:**
1. Create .env file
2. Add your PAT and org name
3. Run `npm install && npm run build`
4. Test with `npm start`
5. Add to Claude Desktop config
6. Restart Claude
7. Start using!

🚀 Ready to go!
