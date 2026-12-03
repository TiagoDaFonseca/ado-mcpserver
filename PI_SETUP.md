# Pi + Azure DevOps MCP Server Setup

## What Was Configured

✅ **MCP Server** registered with Pi in `~/.pi/agent/mcp.json`
✅ **Environment variables** exported in `~/.zshrc`
✅ **Wrapper script** created for Node.js compatibility

## Files Modified

### 1. ~/.pi/agent/mcp.json
Added the "ado" MCP server configuration:
```json
"ado": {
  "command": "/Users/tiagocunha/Code/projects/ado-mcpserver/start-mcp.sh",
  "env": {
    "AZURE_DEVOPS_PAT": "${AZURE_DEVOPS_PAT}",
    "AZURE_DEVOPS_ORG": "${AZURE_DEVOPS_ORG}"
  },
  "timeout": 30,
  "description": "Azure DevOps - manage projects, repos, pipelines, and work items"
}
```

### 2. ~/.zshrc
Added at the end:
```bash
# Azure DevOps MCP Server Configuration
export AZURE_DEVOPS_PAT="your_actual_pat_token_here"
export AZURE_DEVOPS_ORG="your_actual_org_name_here"
```

### 3. /Users/tiagocunha/Code/projects/ado-mcpserver/start-mcp.sh
Wrapper script that ensures Node.js is found and starts the MCP server.

## What You Need To Do

### Step 1: Edit ~/.zshrc

```bash
vi ~/.zshrc
```

Find these lines at the bottom:
```bash
export AZURE_DEVOPS_PAT="your_actual_pat_token_here"
export AZURE_DEVOPS_ORG="your_actual_org_name_here"
```

Replace with YOUR actual values:
```bash
export AZURE_DEVOPS_PAT="your_real_pat_token"
export AZURE_DEVOPS_ORG="your_real_org_name"
```

Save and exit (in vi: `ESC`, then `:wq`, then `ENTER`)

### Step 2: Get Your Credentials

**AZURE_DEVOPS_ORG:**
- Your organization name from: `https://dev.azure.com/YOUR_ORG`
- Example: `nordex-ai-platform` or `mycompany`

**AZURE_DEVOPS_PAT:**
- Go to: `https://dev.azure.com/YOUR_ORG/_usersSettings/tokens`
- Click "New Token"
- Name: `mcp-server` (or anything)
- Scopes (check these):
  - ✓ Code (Read & Write)
  - ✓ Build (Read & Execute)
  - ✓ Work Item Tracking (Read & Write)
  - ✓ Project & Team (Read)
- Click "Create"
- Copy the token immediately (you won't see it again!)

### Step 3: Reload Shell Configuration

```bash
source ~/.zshrc
```

### Step 4: Verify Environment Variables

```bash
echo $AZURE_DEVOPS_PAT  # Should show your token
echo $AZURE_DEVOPS_ORG  # Should show your org name
```

### Step 5: Test Pi Connection

```bash
pi mcp list
```

You should see:
```
✓ ado (connected, tools: 11)
```

### Step 6: Start Using Pi

```bash
pi
```

Then ask questions like:
```
> List all my Azure DevOps projects
> Show repositories in MyProject  
> Create a bug titled "Login button broken"
> Update work item #42 to Done
> Show me all active bugs
```

## Available Commands in Pi

Inside Pi, you can use:

```
/mcp                    # List and manage all MCP servers
/mcp reconnect ado      # Reconnect to Azure DevOps server
/reload                 # Reload MCP configuration
```

## 11 Available Tools

- `mcp__ado__list_projects` - List all projects
- `mcp__ado__get_project` - Get project details
- `mcp__ado__list_repos` - List repositories
- `mcp__ado__get_repo` - Get repository details
- `mcp__ado__list_pipelines` - List pipelines
- `mcp__ado__get_pipeline` - Get pipeline details
- `mcp__ado__list_work_items` - List work items
- `mcp__ado__get_work_item` - Get work item details
- `mcp__ado__create_work_item` - Create new work item
- `mcp__ado__update_work_item` - Update work item
- `mcp__ado__list_teams` - List teams

## Troubleshooting

### "ado" server shows as disconnected

Check environment variables are set:
```bash
echo $AZURE_DEVOPS_PAT
echo $AZURE_DEVOPS_ORG
```

If empty, reload shell:
```bash
source ~/.zshrc
```

### Test server manually

```bash
AZURE_DEVOPS_PAT="your_token" \
AZURE_DEVOPS_ORG="your_org" \
/Users/tiagocunha/Code/projects/ado-mcpserver/start-mcp.sh
```

Should output: `ADO MCP server started successfully`

### View full error details

In Pi:
```
/mcp
```

Select "ado" to see detailed connection status and errors.

## Security Note

- Keep `~/.zshrc` with your PAT secure
- Don't commit it to git
- Consider using a `.env` file and sourcing it instead if sharing code

## Next Steps

1. ✅ Update ~/.zshrc with your credentials
2. ✅ Run `source ~/.zshrc`
3. ✅ Verify with `echo $AZURE_DEVOPS_PAT`
4. ✅ Test with `pi mcp list`
5. ✅ Start Pi with `pi`
6. ✅ Ask Azure DevOps questions!

---

**Setup is ready to use once you add your credentials! 🚀**
