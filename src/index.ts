import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  McpError,
  ErrorCode,
} from "@modelcontextprotocol/sdk/types.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AzureDevOpsClient } from "./azdo-client.js";

// Initialize environment variables
const PAT = process.env.AZURE_DEVOPS_PAT;
const ORG_NAME = process.env.AZURE_DEVOPS_ORG;

if (!PAT || !ORG_NAME) {
  console.error(
    "Error: AZURE_DEVOPS_PAT and AZURE_DEVOPS_ORG environment variables are required"
  );
  process.exit(1);
}

// Initialize Azure DevOps client
const adoClient = new AzureDevOpsClient(ORG_NAME, PAT);

// Initialize MCP server
const server = new Server(
  {
    name: "ado-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const wikiProject = { type: "string", description: "Name or ID of the project" };
const wikiIdentifier = { type: "string", description: "Name or ID of the wiki" };
const wikiPath = { type: "string", description: "Full page path starting with /" };

// Define available tools
const tools: any[] = [
  {
    name: "list_wikis",
    description: "List wikis in an Azure DevOps project",
    inputSchema: {
      type: "object",
      properties: { project_name: wikiProject },
      required: ["project_name"],
    },
  },
  {
    name: "list_wiki_pages",
    description: "List the page tree for a wiki or a subtree under a page",
    inputSchema: {
      type: "object",
      properties: {
        project_name: wikiProject,
        wiki_identifier: wikiIdentifier,
        path: { ...wikiPath, default: "/" },
      },
      required: ["project_name", "wiki_identifier"],
    },
  },
  {
    name: "get_wiki_page",
    description: "Read a wiki page's Markdown and its current ETag",
    inputSchema: {
      type: "object",
      properties: { project_name: wikiProject, wiki_identifier: wikiIdentifier, path: wikiPath },
      required: ["project_name", "wiki_identifier", "path"],
    },
  },
  {
    name: "update_wiki_page",
    description: "Replace an existing wiki page's Markdown. Read the page first and pass its ETag to prevent overwriting concurrent edits.",
    inputSchema: {
      type: "object",
      properties: {
        project_name: wikiProject,
        wiki_identifier: wikiIdentifier,
        path: wikiPath,
        content: { type: "string", description: "Complete replacement Markdown, not a patch" },
        etag: { type: "string", description: "Exact quoted ETag from get_wiki_page" },
        comment: { type: "string", description: "Optional change comment" },
      },
      required: ["project_name", "wiki_identifier", "path", "content", "etag"],
    },
  },
  {
    name: "list_projects",
    description: "List all projects in the Azure DevOps organization",
    inputSchema: {
      type: "object",
      properties: {},
      required: [],
    },
  },
  {
    name: "get_project",
    description: "Get details of a specific project",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
      },
      required: ["project_name"],
    },
  },
  {
    name: "list_repos",
    description: "List all repositories in a project",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
      },
      required: ["project_name"],
    },
  },
  {
    name: "get_repo",
    description: "Get details of a specific repository",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        repo_name: {
          type: "string",
          description: "Name or ID of the repository",
        },
      },
      required: ["project_name", "repo_name"],
    },
  },
  {
    name: "list_pipelines",
    description: "List all pipelines in a project",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
      },
      required: ["project_name"],
    },
  },
  {
    name: "get_pipeline",
    description: "Get details of a specific pipeline",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        pipeline_id: {
          type: "number",
          description: "ID of the pipeline",
        },
      },
      required: ["project_name", "pipeline_id"],
    },
  },
  {
    name: "list_work_items",
    description: "List work items in a project with optional filtering",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        wiql: {
          type: "string",
          description: "WIQL query to filter work items",
        },
      },
      required: ["project_name"],
    },
  },
  {
    name: "get_work_item",
    description: "Get details of a specific work item",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        work_item_id: {
          type: "number",
          description: "ID of the work item",
        },
      },
      required: ["project_name", "work_item_id"],
    },
  },
  {
    name: "create_work_item",
    description: "Create a new work item",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        work_item_type: {
          type: "string",
          description: "Type of work item (e.g., Bug, Task, User Story)",
        },
        title: {
          type: "string",
          description: "Title of the work item",
        },
        description: {
          type: "string",
          description: "Description of the work item",
        },
        assigned_to: {
          type: "string",
          description: "Email or name of assignee (optional)",
        },
        area_path: {
          type: "string",
          description: "Area path for the work item (optional)",
        },
        iteration_path: {
          type: "string",
          description: "Iteration path for the work item (optional)",
        },
      },
      required: ["project_name", "work_item_type", "title"],
    },
  },
  {
    name: "update_work_item",
    description: "Update an existing work item",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        work_item_id: {
          type: "number",
          description: "ID of the work item",
        },
        updates: {
          type: "object",
          description:
            "Object with field names as keys and new values (e.g., {state: 'Done', priority: 1})",
        },
      },
      required: ["project_name", "work_item_id", "updates"],
    },
  },
  {
    name: "list_pull_requests",
    description: "List pull requests in a repository",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        repo_name: {
          type: "string",
          description: "Name or ID of the repository",
        },
        status: {
          type: "string",
          enum: ["active", "completed", "abandoned"],
          description: "Filter by PR status (optional)",
        },
      },
      required: ["project_name", "repo_name"],
    },
  },
  {
    name: "get_pull_request",
    description: "Get details of a specific pull request",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        repo_name: {
          type: "string",
          description: "Name or ID of the repository",
        },
        pull_request_id: {
          type: "number",
          description: "ID of the pull request",
        },
      },
      required: ["project_name", "repo_name", "pull_request_id"],
    },
  },
  {
    name: "create_pull_request",
    description: "Create a new pull request",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        repo_name: {
          type: "string",
          description: "Name or ID of the repository",
        },
        source_branch: {
          type: "string",
          description: "Source branch (e.g., 'refs/heads/feature')",
        },
        target_branch: {
          type: "string",
          description: "Target branch (e.g., 'refs/heads/main')",
        },
        title: {
          type: "string",
          description: "Title of the pull request",
        },
        description: {
          type: "string",
          description: "Description of the pull request (optional)",
        },
      },
      required: ["project_name", "repo_name", "source_branch", "target_branch", "title"],
    },
  },
  {
    name: "update_pull_request",
    description: "Update a pull request (title, description, status)",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        repo_name: {
          type: "string",
          description: "Name or ID of the repository",
        },
        pull_request_id: {
          type: "number",
          description: "ID of the pull request",
        },
        title: {
          type: "string",
          description: "New title (optional)",
        },
        description: {
          type: "string",
          description: "New description (optional)",
        },
        status: {
          type: "string",
          enum: ["active", "completed", "abandoned"],
          description: "New status (optional)",
        },
      },
      required: ["project_name", "repo_name", "pull_request_id"],
    },
  },
  {
    name: "list_teams",
    description: "List all teams in a project",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
      },
      required: ["project_name"],
    },
  },
  {
    name: "get_team",
    description: "Get details of a specific team",
    inputSchema: {
      type: "object",
      properties: {
        project_name: {
          type: "string",
          description: "Name or ID of the project",
        },
        team_name: {
          type: "string",
          description: "Name of the team",
        },
      },
      required: ["project_name", "team_name"],
    },
  },
];

// Handle list tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools,
}));

// Handle call tool
server.setRequestHandler(CallToolRequestSchema, async (request: any) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      case "list_wikis":
        result = await adoClient.listWikis(args?.project_name);
        break;

      case "list_wiki_pages":
        result = await adoClient.listWikiPages(args?.project_name, args?.wiki_identifier, args?.path);
        break;

      case "get_wiki_page":
        result = await adoClient.getWikiPage(args?.project_name, args?.wiki_identifier, args?.path);
        break;

      case "update_wiki_page":
        result = await adoClient.updateWikiPage(
          args?.project_name, args?.wiki_identifier, args?.path, args?.content, args?.etag, args?.comment
        );
        break;

      case "list_projects":
        result = await adoClient.listProjects();
        break;

      case "get_project":
        result = await adoClient.getProject(
          args.project_name as string
        );
        break;

      case "list_repos":
        result = await adoClient.listRepositories(
          args.project_name as string
        );
        break;

      case "get_repo":
        result = await adoClient.getRepository(
          args.project_name as string,
          args.repo_name as string
        );
        break;

      case "list_pipelines":
        result = await adoClient.listPipelines(
          args.project_name as string
        );
        break;

      case "get_pipeline":
        result = await adoClient.getPipeline(
          args.project_name as string,
          args.pipeline_id as number
        );
        break;

      case "list_work_items":
        result = await adoClient.listWorkItems(
          args.project_name as string,
          args.wiql as string | undefined
        );
        break;

      case "get_work_item":
        result = await adoClient.getWorkItem(
          args.project_name as string,
          args.work_item_id as number
        );
        break;

      case "create_work_item":
        result = await adoClient.createWorkItem(
          args.project_name as string,
          args.work_item_type as string,
          args.title as string,
          {
            description: args.description as string | undefined,
            assigned_to: args.assigned_to as string | undefined,
            area_path: args.area_path as string | undefined,
            iteration_path: args.iteration_path as string | undefined,
          }
        );
        break;

      case "update_work_item":
        result = await adoClient.updateWorkItem(
          args.project_name as string,
          args.work_item_id as number,
          args.updates as Record<string, unknown>
        );
        break;

      case "list_pull_requests":
        result = await adoClient.listPullRequests(
          args.project_name as string,
          args.repo_name as string,
          args.status ? { status: args.status as "active" | "completed" | "abandoned" } : undefined
        );
        break;

      case "get_pull_request":
        result = await adoClient.getPullRequest(
          args.project_name as string,
          args.repo_name as string,
          args.pull_request_id as number
        );
        break;

      case "create_pull_request":
        result = await adoClient.createPullRequest(
          args.project_name as string,
          args.repo_name as string,
          {
            sourceRefName: args.source_branch as string,
            targetRefName: args.target_branch as string,
            title: args.title as string,
            description: args.description as string | undefined,
          }
        );
        break;

      case "update_pull_request":
        result = await adoClient.updatePullRequest(
          args.project_name as string,
          args.repo_name as string,
          args.pull_request_id as number,
          {
            title: args.title as string | undefined,
            description: args.description as string | undefined,
            status: args.status as "active" | "completed" | "abandoned" | undefined,
          }
        );
        break;

      case "list_teams":
        result = await adoClient.listTeams(
          args.project_name as string
        );
        break;

      case "get_team":
        result = await adoClient.getTeam(
          args.project_name as string,
          args.team_name as string
        );
        break;

      default:
        throw new McpError(
          ErrorCode.MethodNotFound,
          `Tool "${name}" not found`
        );
    }

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text" as const,
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("ADO MCP server started successfully");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
