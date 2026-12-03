# Azure DevOps MCP Server

An MCP (Model Context Protocol) server for interacting with Azure DevOps using Personal Access Token (PAT) authentication. This server provides tools to manage projects, repositories, pipelines, work items, and teams.

## Prerequisites

- Node.js 18+ installed
- An Azure DevOps organization with projects
- A Personal Access Token (PAT) with appropriate scopes

## Setup

### 1. Create a Personal Access Token (PAT)

1. Go to https://dev.azure.com/YOUR_ORG/_usersSettings/tokens
2. Click "New Token"
3. Configure the token with the following scopes:
   - **Code**: Read & Write (for repositories)
   - **Build**: Read & Execute (for pipelines)
   - **Work Item Tracking**: Read & Write (for work items)
   - **Project & Team**: Read (for teams and projects)
4. Copy the generated token and store it securely

### 2. Install Dependencies

```bash
cd /Users/tiagocunha/Code/projects/ado-mcpserver
npm install
```

### 3. Configure Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```
AZURE_DEVOPS_PAT=your_personal_access_token
AZURE_DEVOPS_ORG=your_organization_name
```

## Build and Run

### Build the TypeScript code

```bash
npm run build
```

### Start the server

```bash
npm start
```

The server will output: `ADO MCP server started successfully`

### Development mode (with auto-reload)

```bash
npm run dev
```

## Available Tools

### Projects

- **list_projects** - List all projects in the organization
- **get_project** - Get details of a specific project

### Repositories

- **list_repos** - List all repositories in a project
- **get_repo** - Get details of a specific repository

### Wikis

- **list_wikis** — List wikis in a project.
- **list_wiki_pages** — List the page tree, optionally starting at a specific path.
- **get_wiki_page** — Read a page's Markdown (`page.content`) and its current `etag`.
- **update_wiki_page** — Replace an existing page's Markdown. Pass the exact `etag` from the read, the full updated Markdown as `content`, and optionally a `comment`. If another edit wins, read the page again and reapply your changes.

Use `project_name` and, for page tools, `wiki_identifier` (name or ID) and a slash-prefixed page `path`. The page tree defaults to `/`. The PAT needs **Wiki (Read)** for listing and reading or **Wiki (Read & write)** for updates, and the token's identity needs access to the wiki.

After running `npm run build`, start a new Pi session so it picks up the new tools.

### Pipelines

- **list_pipelines** - List all build/release pipelines in a project
- **get_pipeline** - Get details of a specific pipeline

### Work Items

- **list_work_items** - List work items (optionally filtered with WIQL)
- **get_work_item** - Get details of a specific work item
- **create_work_item** - Create a new work item (Bug, Task, User Story, etc.)
- **update_work_item** - Update fields on an existing work item

### Teams

- **list_teams** - List all teams in a project
- **get_team** - Get details of a specific team

## Tool Usage Examples

### List all projects

```json
{
  "name": "list_projects"
}
```

### Get a specific project

```json
{
  "name": "get_project",
  "arguments": {
    "project_name": "MyProject"
  }
}
```

### List repositories in a project

```json
{
  "name": "list_repos",
  "arguments": {
    "project_name": "MyProject"
  }
}
```

### List work items with WIQL filtering

```json
{
  "name": "list_work_items",
  "arguments": {
    "project_name": "MyProject",
    "wiql": "SELECT [System.Id], [System.Title], [System.State] FROM workitems WHERE [System.State] = 'Active' AND [System.WorkItemType] = 'Bug'"
  }
}
```

### Create a new work item

```json
{
  "name": "create_work_item",
  "arguments": {
    "project_name": "MyProject",
    "work_item_type": "Bug",
    "title": "Login button not working",
    "description": "The login button on the homepage is not responding to clicks",
    "assigned_to": "user@example.com",
    "area_path": "MyProject\\Backend",
    "iteration_path": "MyProject\\Sprint 1"
  }
}
```

### Update a work item

```json
{
  "name": "update_work_item",
  "arguments": {
    "project_name": "MyProject",
    "work_item_id": 123,
    "updates": {
      "State": "Done",
      "Priority": 1
    }
  }
}
```

## Integration with MCP Clients

### Using with Claude via MCP

Add this to your MCP client configuration (e.g., `claude_desktop_config.json`):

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

### Using with other MCP clients

Ensure your MCP client can spawn the server and pass the required environment variables.

## API Reference

This server uses the Azure DevOps REST API v7.0 and v7.1-preview.1. For more information, see:
- [Azure DevOps REST API Documentation](https://docs.microsoft.com/en-us/rest/api/azure/devops)

## Error Handling

The server will return errors with detailed messages if:
- Authentication fails (check your PAT and organization name)
- A project or resource doesn't exist
- The PAT lacks required scopes
- API rate limits are reached

## Security Considerations

- Never commit `.env` files with your PAT to version control
- Use environment variables or secure credential storage
- Rotate your PAT regularly
- Use the minimum required scopes when creating PATs
- Consider using managed identities for server deployments

## Troubleshooting

### "AZURE_DEVOPS_PAT and AZURE_DEVOPS_ORG environment variables are required"

Ensure both environment variables are set before starting the server.

### "Azure DevOps API error: 401"

Your PAT is invalid or expired. Create a new one and update the environment variable.

### "Azure DevOps API error: 403"

Your PAT lacks the required scopes. Regenerate it with the appropriate permissions.

### "Azure DevOps API error: 404"

The project or resource doesn't exist. Check the project name and try again.

## Project Structure

```
ado-mcpserver/
├── src/
│   ├── index.ts         # Main MCP server implementation
│   └── azdo-client.ts   # Azure DevOps API client
├── dist/                # Compiled JavaScript (after build)
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
├── .env.example         # Environment variable template
└── README.md            # This file
```

## Development

The project uses:
- **TypeScript** for type-safe development
- **Model Context Protocol SDK** for MCP implementation
- **Native fetch API** for HTTP requests

## License

MIT

## Support

For issues with the MCP server, check:
1. Environment variables are correctly set
2. PAT has sufficient scopes
3. Organization name is correct (from dev.azure.com URL)
4. Network connectivity to dev.azure.com

For Azure DevOps API documentation, visit:
https://docs.microsoft.com/en-us/rest/api/azure/devops
