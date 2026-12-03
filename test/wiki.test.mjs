import assert from "node:assert/strict";
import { test } from "node:test";
import { AzureDevOpsClient } from "../dist/azdo-client.js";

test("wiki reads and conditional updates use the documented API", async (t) => {
  const etag = '"old-version"';
  const client = new AzureDevOpsClient("example", "test-token");
  const calls = [];
  let status = 200;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    calls.push({ url: new URL(url), ...init });
    return new Response(JSON.stringify({ content: "# Page" }), {
      status,
      headers: { ETag: init.method === "PUT" ? '"new-version"' : etag },
    });
  });
  const project = "Project Name";
  const wiki = "My Wiki";
  const path = "/Guide/A & B#1";

  await client.listWikis(project);
  assert.equal(calls[0].url.pathname, "/example/Project%20Name/_apis/wiki/wikis");
  assert.equal(calls[0].url.searchParams.get("api-version"), "7.1");

  await client.listWikiPages(project, wiki);
  assert.equal(calls[1].url.searchParams.get("path"), "/");
  assert.equal(calls[1].url.searchParams.get("recursionLevel"), "Full");

  const read = await client.getWikiPage(project, wiki, path);
  assert.deepEqual(read, { page: { content: "# Page" }, etag });
  assert.equal(calls[2].url.pathname, "/example/Project%20Name/_apis/wiki/wikis/My%20Wiki/pages");
  assert.equal(calls[2].url.searchParams.get("path"), path);
  assert.equal(calls[2].url.searchParams.get("includeContent"), "true");
  assert.equal(calls[2].headers.Accept, "application/json");

  const updated = await client.updateWikiPage(project, wiki, path, "# Updated", etag, "A & B");
  assert.equal(updated.etag, '"new-version"');
  assert.equal(calls[3].method, "PUT");
  assert.equal(calls[3].headers["If-Match"], etag);
  assert.equal(calls[3].url.searchParams.get("comment"), "A & B");
  assert.deepEqual(JSON.parse(calls[3].body), { content: "# Updated" });

  await assert.rejects(client.updateWikiPage(project, wiki, path, "", "*"), /quoted etag/);
  assert.equal(calls.length, 4);

  status = 412;
  await assert.rejects(client.updateWikiPage(project, wiki, path, "", etag), /Read the page again/);
  assert.equal(calls.length, 5);
});
