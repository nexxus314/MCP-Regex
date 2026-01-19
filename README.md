

# 📘 Regex Search Tool (AI / ML Utility)

This project is a **simple local tool** that helps search through files using **regular expressions (regex)** and returns the **exact line numbers** where matches occur.

It is useful in **AI / ML workflows** where:

* Large datasets or code files need to be scanned
* Specific keywords, patterns, or configurations must be found quickly
* Tools need to interact with local files programmatically

---

## ✨ What this project does

* Takes a **folder path** and a **regex pattern**
* Searches all text files in that folder
* Returns:

  * File name
  * Line number
  * Matching line content

---

## 📂 Project Contents

```
mcp-regex/
├── server.js            # Runs the tool as an MCP server (advanced)
├── regex-search.js      # Simple CLI version (recommended)
├── package.json
└── tools/
    └── regexSearch.js   # Core logic for regex searching
```

---

## 🛠️ Requirements

* Node.js (v18 or above)

---

## ▶️ How to Run (Simple Way – Recommended)

This is the **easiest and most reliable** way to use the project.

### Run from terminal:

```bash
node regex-search.js <directory> <pattern>
```

### Example:

```bash
node regex-search.js . import
```

### Output example:

```
server.js : line 1 → import { Server } from "@modelcontextprotocol/sdk/server/index.js";
```

---

## 📄 File Types Supported

The tool only searches **text files**, such as:

* `.txt`
* `.js`
* `.json`
* `.md`
* `.html`
* `.css`

(Binary files like images are ignored.)

---

## 🤖 AI / ML Relevance

This tool demonstrates:

* Automated file analysis
* Pattern recognition using regex
* Local data inspection for ML preprocessing
* Tool integration concepts used in AI systems
* How AI tools can interact with local environments

In real AI systems, similar tools are used to:

* Scan datasets
* Extract features
* Detect patterns in logs or configs
* Assist language models with local context

---

## 🧠 How It Works (Simple Explanation)

1. User gives a folder and a regex pattern
2. Tool reads files in the folder
3. Files are split into lines
4. Regex is applied line by line
5. Matches are printed with line numbers

---

## 🔵 Advanced Mode (Optional)

The same logic can also run as an **MCP server**, allowing AI tools or IDEs to call it automatically.

This mode is **not required** for basic usage.

---

## ⚠️ Common Issues

* **No matches found** → pattern does not exist in files
* **Folder not found** → check the directory path
* **Binary files ignored** → expected behavior

---

## 📌 Summary

* Simple regex-based file search tool
* Useful for AI / ML-related file analysis
* Works locally
* Easy to run
* Demonstrates practical tooling concepts

---

## 👤 Author

**Adhithyan S**

---

I