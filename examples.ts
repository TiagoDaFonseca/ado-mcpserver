#!/usr/bin/env node

/**
 * Example test script for the Azure DevOps MCP Server
 * This demonstrates how to interact with the server programmatically
 */

import { AzureDevOpsClient } from "./dist/azdo-client.js";

const PAT = process.env.ADO_PAT || "demo_pat";
const ORG_NAME = process.env.ADO_ORG_NAME || "demo_org";

async function runExamples() {
  const client = new AzureDevOpsClient(ORG_NAME, PAT);

  try {
    console.log("=== Azure DevOps MCP Server Examples ===\n");

    // Example 1: List Projects
    console.log("1. Listing projects...");
    try {
      const projects = await client.listProjects();
      console.log("Projects:", JSON.stringify(projects, null, 2));
      console.log();
    } catch (error) {
      console.log("Note: This example requires a valid PAT and organization.\n");
    }

    // Example 2: List Repositories (requires project name)
    console.log(
      "2. Listing repositories (would require a valid project name)..."
    );
    console.log(
      "   Usage: const repos = await client.listRepositories('MyProject');\n"
    );

    // Example 3: List Work Items with WIQL
    console.log("3. Listing work items with WIQL filter...");
    console.log(
      "   Usage: const items = await client.listWorkItems('MyProject', 'SELECT [System.Id], [System.Title] FROM workitems WHERE [System.State] = \\'Active\\'');\n"
    );

    // Example 4: Create Work Item
    console.log("4. Creating a work item...");
    console.log(
      "   Usage: const item = await client.createWorkItem('MyProject', 'Bug', 'Title', { description: '...' });\n"
    );

    // Example 5: Update Work Item
    console.log("5. Updating a work item...");
    console.log(
      "   Usage: const updated = await client.updateWorkItem('MyProject', 123, { State: 'Done', Priority: 1 });\n"
    );

    // Example 6: List Pipelines
    console.log("6. Listing pipelines...");
    console.log(
      "   Usage: const pipelines = await client.listPipelines('MyProject');\n"
    );

    // Example 7: List Teams
    console.log("7. Listing teams...");
    console.log("   Usage: const teams = await client.listTeams('MyProject');\n");

    console.log("=== For MCP Integration ===");
    console.log(
      "The server is designed to be used through the Model Context Protocol (MCP)."
    );
    console.log("See INTEGRATION.md for client configuration examples.");
  } catch (error) {
    console.error("Error:", error);
  }
}

runExamples();
