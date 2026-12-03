/**
 * Azure DevOps API Client
 * Handles authentication and API calls using Personal Access Token (PAT)
 */

interface ApiResponse {
  value?: unknown[];
  [key: string]: unknown;
}

export class AzureDevOpsClient {
  private orgName: string;
  private pat: string;
  private baseUrl: string;
  private authHeader: string;

  constructor(orgName: string, pat: string) {
    this.orgName = orgName;
    this.pat = pat;
    this.baseUrl = `https://dev.azure.com/${orgName}`;
    // Create Basic Auth header with PAT
    this.authHeader = `Basic ${Buffer.from(`:${pat}`).toString("base64")}`;
  }

  /**
   * Make a GET request to Azure DevOps API
   */
  private async get(endpoint: string): Promise<unknown> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: this.authHeader,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(
        `Azure DevOps API error: ${response.status} - ${error}`
      );
    }

    return response.json();
  }

  /**
   * Make a POST request to Azure DevOps API
   */
  private async post(
    endpoint: string,
    body: unknown
  ): Promise<unknown> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: this.authHeader,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(
        `Azure DevOps API error: ${response.status} - ${error}`
      );
    }

    return response.json();
  }

  /**
   * Make a PATCH request to Azure DevOps API
   */
  private async patch(
    endpoint: string,
    body: unknown,
    contentType = "application/json-patch+json"
  ): Promise<unknown> {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        Authorization: this.authHeader,
        "Content-Type": contentType,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(
        `Azure DevOps API error: ${response.status} - ${error}`
      );
    }

    return response.json();
  }

  /**
   * List all projects in the organization
   */
  async listProjects(): Promise<unknown> {
    return this.get("/_apis/projects?api-version=7.0");
  }

  /**
   * Get a specific project
   */
  async getProject(projectName: string): Promise<unknown> {
    return this.get(
      `/_apis/projects/${projectName}?api-version=7.0`
    );
  }

  /**
   * List repositories in a project
   */
  async listRepositories(projectName: string): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/git/repositories?api-version=7.0`
    );
  }

  /**
   * Get a specific repository
   */
  async getRepository(projectName: string, repoName: string): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/git/repositories/${repoName}?api-version=7.0`
    );
  }

  private wikiEndpoint(project: string, wiki?: string): string {
    const segment = (value: string, name: string) => {
      if (typeof value !== "string" || !value.trim() || /^\.{1,2}$/.test(value)) {
        throw new Error(`${name} must be a non-empty name or ID`);
      }
      return encodeURIComponent(value);
    };
    const base = `/${segment(project, "project_name")}/_apis/wiki/wikis`;
    return wiki === undefined ? base : `${base}/${segment(wiki, "wiki_identifier")}/pages`;
  }

  private async wikiRequest(
    endpoint: string,
    params: Record<string, string>,
    edit?: { content: string; etag: string }
  ) {
    const query = new URLSearchParams({ "api-version": "7.1", ...params });
    const headers: Record<string, string> = {
      Authorization: this.authHeader,
      Accept: "application/json",
    };
    if (edit) {
      headers["Content-Type"] = "application/json";
      headers["If-Match"] = edit.etag;
    }
    const response = await fetch(`${this.baseUrl}${endpoint}?${query}`, {
      method: edit ? "PUT" : "GET",
      headers,
      body: edit ? JSON.stringify({ content: edit.content }) : undefined,
    });

    if (edit && (response.status === 409 || response.status === 412)) {
      throw new Error("Wiki update conflict. Read the page again and reapply your changes to the latest version.");
    }
    if (!response.ok) {
      throw new Error(`Azure DevOps Wiki API error: HTTP ${response.status}`);
    }

    return { data: await response.json(), etag: response.headers.get("etag") };
  }

  async listWikis(project: string): Promise<unknown> {
    return (await this.wikiRequest(this.wikiEndpoint(project), {})).data;
  }

  private wikiPagesEndpoint(project: string, wiki: string, path: string): string {
    if (typeof wiki !== "string") {
      throw new Error("wiki_identifier is required");
    }
    if (typeof path !== "string" || !path.startsWith("/")) {
      throw new Error("path must start with /");
    }
    return this.wikiEndpoint(project, wiki);
  }

  async listWikiPages(project: string, wiki: string, path = "/"): Promise<unknown> {
    const endpoint = this.wikiPagesEndpoint(project, wiki, path);
    return (await this.wikiRequest(endpoint, { path, recursionLevel: "Full" })).data;
  }

  async getWikiPage(project: string, wiki: string, path: string) {
    const endpoint = this.wikiPagesEndpoint(project, wiki, path);
    const { data: page, etag } = await this.wikiRequest(endpoint, { path, includeContent: "true" });
    return { page, etag };
  }

  async updateWikiPage(
    project: string, wiki: string, path: string, content: string, etag: string, comment?: string
  ) {
    const endpoint = this.wikiPagesEndpoint(project, wiki, path);
    if (path === "/") {
      throw new Error("The wiki root is not an editable page");
    }
    if (typeof content !== "string") {
      throw new Error("content must be a Markdown string");
    }
    if (typeof etag !== "string" || !/^"[^"\r\n]+"$/.test(etag)) {
      throw new Error("Pass the exact quoted etag returned by get_wiki_page");
    }
    if (comment !== undefined && typeof comment !== "string") {
      throw new Error("comment must be a string");
    }
    const { data: page, etag: newEtag } = await this.wikiRequest(
      endpoint, comment === undefined ? { path } : { path, comment }, { content, etag }
    );
    return { page, etag: newEtag };
  }

  /**
   * List pipelines in a project
   */
  async listPipelines(projectName: string): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/pipelines?api-version=7.1-preview.1`
    );
  }

  /**
   * Get a specific pipeline
   */
  async getPipeline(projectName: string, pipelineId: number): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/pipelines/${pipelineId}?api-version=7.1-preview.1`
    );
  }

  /**
   * List work items in a project (optionally filtered by WIQL)
   */
  async listWorkItems(
    projectName: string,
    wiql?: string
  ): Promise<unknown> {
    if (wiql) {
      return this.post(
        `/${projectName}/_apis/wit/wiql?api-version=7.0`,
        { query: wiql }
      );
    }

    return this.get(
      `/${projectName}/_apis/wit/workitems?api-version=7.0`
    );
  }

  /**
   * Get a specific work item
   */
  async getWorkItem(projectName: string, workItemId: number): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/wit/workitems/${workItemId}?api-version=7.0&$expand=all`
    );
  }

  /**
   * Create a new work item
   */
  async createWorkItem(
    projectName: string,
    workItemType: string,
    title: string,
    options?: {
      description?: string;
      assigned_to?: string;
      area_path?: string;
      iteration_path?: string;
    }
  ): Promise<unknown> {
    const body = [
      {
        op: "add",
        path: "/fields/System.Title",
        value: title,
      },
    ];

    if (options?.description) {
      body.push({
        op: "add",
        path: "/fields/System.Description",
        value: options.description,
      });
    }

    if (options?.assigned_to) {
      body.push({
        op: "add",
        path: "/fields/System.AssignedTo",
        value: options.assigned_to,
      });
    }

    if (options?.area_path) {
      body.push({
        op: "add",
        path: "/fields/System.AreaPath",
        value: options.area_path,
      });
    }

    if (options?.iteration_path) {
      body.push({
        op: "add",
        path: "/fields/System.IterationPath",
        value: options.iteration_path,
      });
    }

    return this.patch(
      `/${projectName}/_apis/wit/workitems/$${workItemType}?api-version=7.0`,
      body
    );
  }

  /**
   * Update an existing work item
   */
  async updateWorkItem(
    projectName: string,
    workItemId: number,
    updates: Record<string, unknown>
  ): Promise<unknown> {
    const body = Object.entries(updates).map(([field, value]) => ({
      op: "add",
      path: `/fields/System.${field}`,
      value,
    }));

    return this.patch(
      `/${projectName}/_apis/wit/workitems/${workItemId}?api-version=7.0`,
      body,
      "application/json-patch+json"
    );
  }

  /**
   * List pull requests in a repository
   */
  async listPullRequests(
    projectName: string,
    repoName: string,
    criteria?: {
      status?: "active" | "completed" | "abandoned";
    }
  ): Promise<unknown> {
    let endpoint = `/${projectName}/_apis/git/repositories/${repoName}/pullrequests?api-version=7.0`;
    if (criteria?.status) {
      endpoint += `&searchCriteria.status=${criteria.status}`;
    }
    return this.get(endpoint);
  }

  /**
   * Get a specific pull request
   */
  async getPullRequest(
    projectName: string,
    repoName: string,
    prId: number
  ): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/git/repositories/${repoName}/pullrequests/${prId}?api-version=7.0`
    );
  }

  /**
   * Create a new pull request
   */
  async createPullRequest(
    projectName: string,
    repoName: string,
    prData: {
      sourceRefName: string;
      targetRefName: string;
      title: string;
      description?: string;
      reviewers?: Array<{ id: string }>;
    }
  ): Promise<unknown> {
    return this.post(
      `/${projectName}/_apis/git/repositories/${repoName}/pullrequests?api-version=7.0`,
      prData
    );
  }

  /**
   * Update a pull request
   */
  async updatePullRequest(
    projectName: string,
    repoName: string,
    prId: number,
    updates: {
      title?: string;
      description?: string;
      status?: "active" | "completed" | "abandoned";
    }
  ): Promise<unknown> {
    return this.patch(
      `/${projectName}/_apis/git/repositories/${repoName}/pullrequests/${prId}?api-version=7.0`,
      updates
    );
  }

  /**
   * List teams in a project
   */
  async listTeams(projectName: string): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/teams?api-version=7.0`
    );
  }

  /**
   * Get a specific team
   */
  async getTeam(projectName: string, teamName: string): Promise<unknown> {
    return this.get(
      `/${projectName}/_apis/teams/${teamName}?api-version=7.0`
    );
  }
}
