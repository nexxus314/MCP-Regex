import fs from "fs";
import path from "path";

const ALLOWED_EXTENSIONS = [
  ".txt",
  ".js",
  ".ts",
  ".json",
  ".html",
  ".css",
  ".md",
];


export const regexSearchTool = {
  name: "regex_search",
  description: "Search files using a regex and return matched line numbers",

  inputSchema: {
    type: "object",
    properties: {
      directory: {
        type: "string",
        description: "Directory to search in",
      },
      pattern: {
        type: "string",
        description: "Regex pattern to search for",
      },
    },
    required: ["directory", "pattern"],
  },

  async execute(args) {
  const { directory, pattern } = args;

  if (!fs.existsSync(directory)) {
    return {
      content: [
        { type: "text", text: `ERROR: Directory not found: ${directory}` },
      ],
    };
  }

  const items = fs.readdirSync(directory);
  const results = [];

  for (const item of items) {
    const filePath = path.join(directory, item);

    if (!fs.statSync(filePath).isFile()) continue;

    const ext = path.extname(filePath);
    if (!ALLOWED_EXTENSIONS.includes(ext)) continue;

    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split(/\r?\n/);

    lines.forEach((line, index) => {
      const regex = new RegExp(pattern, "i");

      if (regex.test(line)) {
        results.push(
          `${item} : line ${index + 1} → ${line.trim()}`
        );
      }
    });
  }

  if (results.length === 0) {
    return {
      content: [{ type: "text", text: "No matches found" }],
    };
  }

  return {
    content: [{ type: "text", text: results.join("\n") }],
  };
}


};
