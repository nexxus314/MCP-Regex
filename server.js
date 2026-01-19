import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { regexSearchTool } from "./tools/regexSearch.js";

async function startServer() {
  const server = new Server(
    {
      name: "regex-search-mcp",
      version: "1.0.0",
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        {
          name: regexSearchTool.name,
          description: regexSearchTool.description,
          inputSchema: regexSearchTool.inputSchema,
        },
      ],
    };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    if (name === regexSearchTool.name) {
      return regexSearchTool.execute(args);
    }

    throw new Error(`Unknown tool: ${name}`);
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);

  process.stdin.resume();
}

startServer().catch((err) => {
  console.error("Failed to start MCP server:", err);
  process.exit(1);
});
