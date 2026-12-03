# Getting Started with Azure DevOps MCP Server

This guide will help you set up and start using the Azure DevOps MCP Server with AI assistants like Claude.

## Quick Start (5 minutes)

### 1. Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **Azure DevOps Account** - [Create Free Account](https://dev.azure.com)
- **Personal Access Token (PAT)** - See setup instructions below

### 2. Create Personal Access Token

1. Go to: `https://dev.azure.com/YOUR_ORG/_usersSettings/tokens`
   - Replace `YOUR_ORG` with your organization name from your dev.azure.com URL

2. Click **"New Token"**

3. Configure the token:
   - **Name**: `mcp-server` (or any name you prefer)
   - **Organization**: Select your organization
   - **Expiration**: Set to your preference
   - **Scopes**: Check the following:
     - ✅ Code (Read & Write)
     - ✅ Build (Read & Execute)
     - ✅ Work Item Tracking (Read & Write)
     - ✅ Project & Team (Read)

4. Click **"Create"** and **copy the token immediately** (you won't see it again)

### 3. Configure the Server

```bash
# Navigate to the project directory
cd /Users/tiagocunha/Code/projects/ado-mcpserver

# Copy the environment template
cp .env.example .env

# Edit .env with your credentials
nano .env
# (or use your preferred editor)
```

Your `.env` file should look like:

```env
AZURE_DEVOPS_PAT=your_token_here
AZURE_DEVOPS_ORG=your_org_name
```

### 4. Install and Build

```bash
# Install dependencies
npm install

# Build TypeScript to JavaScript
npm run build
```

### 5. Test the Server

```bash
# Start the server
npm start
```

You should see: `ADO MCP server started successfully`

Press `Ctrl+C` to stop.

## Integration with Claude Desktop

### macOS

1. **Build the server** (if not done already):
   ```bash
   cd /Users/tiagocunha/Code/projects/ado-mcpserver
   npm run build
   ```

2. **Edit Claude's config**:
   ```bash
   nano ~/Library/Application\ Support/Claude/claude_desktop_config.json
   ```

3. **Add the MCP server** configuration:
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

4. **Restart Claude Desktop** - Close and reopen the application

5. **Verify** - Look for the 🔌 icon in Claude's input area, indicating MCP servers are available

### Windows

1. **Build the server**:
   ```cmd
   cd C:\path\to\ado-mcpserver
   npm run build
   ```

2. **Edit Claude's config**:
   Open `%AppData%\Claude\claude_desktop_config.json`

3. **Add the MCP server** configuration:
   ```json
   {
     "mcpServers": {
       "ado": {
         "command": "node",
         "args": ["C:\\path\\to\\ado-mcpserver\\dist\\index.js"],
         "env": {
           "AZURE_DEVOPS_PAT": "your_pat_token",
           "AZURE_DEVOPS_ORG": "your_org_name"
         }
       }
     }
   }
   ```

4. **Restart Claude Desktop**

## Available Commands

Once integrated with Claude, you can ask it to:

### Projects
- "List all my Azure DevOps projects"
- "Get details about project 'MyProject'"

### Repositories
- "Show me all repositories in MyProject"
- "Get details of the 'main-repo' repository"

### Pipelines
- "List all build pipelines in MyProject"
- "Show me pipeline details for pipeline ID 42"

### Work Items
- "List all bugs in MyProject"
- "Get details about work item #123"
- "Create a new bug titled 'Login button broken'"
- "Update work item #456 to Done"
- "Find all active tasks assigned to me"

### Teams
- "List all teams in MyProject"
- "Show me team 'BackendTeam' details"

## Common Issues

### "AZURE_DEVOPS_PAT and AZURE_DEVOPS_ORG environment variables are required"

**Solution**: Make sure your `.env` file is set up correctly and both values are non-empty.

```bash
cat .env  # Verify the file has content
```

### "Error: 401 - Unauthorized"

**Solutions**:
1. Check that your PAT is correct
2. Verify the PAT hasn't expired
3. Check that the PAT has the required scopes

**To regenerate**:
1. Go to: `https://dev.azure.com/YOUR_ORG/_usersSettings/tokens`
2. Click your token and select **"Regenerate"**
3. Update your `.env` file

### "Error: 403 - Forbidden"

**Solution**: Your PAT lacks required permissions. Regenerate it with more scopes:
- Code (Read & Write)
- Build (Read & Execute)
- Work Item Tracking (Read & Write)
- Project & Team (Read)

### "Error: 404 - Not Found"

**Solutions**:
1. Check the project name is correct (case-sensitive)
2. Verify the project exists in your organization
3. Try listing projects to see available options

### Claude Shows "🛑 Error" on MCP Icon

**Solutions**:
1. Check Claude's error log: `~/Library/Logs/Claude/mcp-server.log`
2. Verify the server starts manually: `npm start`
3. Check the config file syntax (must be valid JSON)
4. Restart Claude Desktop

## Development

### Run in Development Mode

```bash
npm run dev
```

This watches for changes and rebuilds automatically.

### Project Structure

```
ado-mcpserver/
├── src/
│   ├── index.ts         # MCP server implementation
│   └── azdo-client.ts   # Azure DevOps API client
├── dist/                # Compiled JavaScript (auto-generated)
├── package.json
├── tsconfig.json
├── .env.example
├── README.md
├── INTEGRATION.md
└── GETTING_STARTED.md   # This file
```

### Modifying the Server

1. Edit TypeScript files in `src/`
2. Run `npm run build`
3. Test with `npm start`
4. For Claude Desktop changes, restart the app

## Security Best Practices

1. **Never commit `.env`** - It contains your PAT!
2. **Use `.gitignore`** - Already configured to ignore `.env`
3. **Rotate PATs regularly** - Azure DevOps allows up to 50 active PATs
4. **Use minimal scopes** - Only grant what you need
5. **Different tokens for different tools** - Consider separate PATs for different integrations
6. **Environment variables in production** - Use secure credential management

## Troubleshooting

### Test Basic Connectivity

```bash
# Set environment variables
export AZURE_DEVOPS_PAT="your_token"
export AZURE_DEVOPS_ORG="your_org"

# Run the server
npm start
```

If the server starts successfully, the connection works.

### Check Network

```bash
# Test connectivity to Azure DevOps
curl -H "Authorization: Basic $(echo -n ":YOUR_PAT" | base64)" \
  https://dev.azure.com/YOUR_ORG/_apis/projects?api-version=7.0
```

Should return a JSON list of projects.

### View Full Error Details

```bash
# Run with debug output
DEBUG=* npm start
```

## Next Steps

1. **Explore**: Try different commands with Claude to explore your Azure DevOps data
2. **Customize**: Extend the server with additional Azure DevOps API endpoints (see `src/azdo-client.ts`)
3. **Automate**: Use Claude with the MCP server to automate Azure DevOps tasks
4. **Integrate**: Combine with other MCP servers for powerful workflows

## Resources

- [Azure DevOps Documentation](https://docs.microsoft.com/azure/devops)
- [Azure DevOps REST API](https://docs.microsoft.com/rest/api/azure/devops)
- [MCP Protocol](https://modelcontextprotocol.io)
- [Personal Access Tokens Guide](https://docs.microsoft.com/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate)

## Support

For issues:
1. Check the README.md for detailed API documentation
2. Review INTEGRATION.md for client-specific setup
3. Check Azure DevOps API documentation for endpoint details
4. Verify your PAT permissions and validity

## Tips

- **List commands often**: Use Claude to list projects, repos, and work items to explore your organization structure
- **Ask naturally**: Claude understands natural language like "Show me all bugs assigned to John"
- **Chain operations**: Ask Claude to perform multiple operations in sequence
- **Filter with WIQL**: For advanced filtering of work items, use WIQL queries (Work Item Query Language)

Happy automating! 🚀
