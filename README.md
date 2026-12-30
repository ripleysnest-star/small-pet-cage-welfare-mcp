# Small-Pet Cage Welfare & Bar Spacing Checker (Library + MCP Server)

Zero-dependency UK/US small-pet cage floor area, volume, and bar spacing welfare evaluator (rats, hamsters, mice, guinea pigs) with stdio MCP server.

- Full interactive guide & reference: https://bruxlings.com/pages/cage-checker
- License: MIT
- Zero runtime dependencies (Node.js 18+ ESM + stdio Model Context Protocol server)

## Quick Start

```js
import * as tool from '@ripleysnest/small-pet-cage-welfare';
```

## MCP Server (`stdio`)

Add to any MCP client (`Claude Desktop`, `Cursor`, `VS Code`, `Codex`):

```json
{
  "mcpServers": {
    "small-pet-cage-welfare-mcp": {
      "command": "npx",
      "args": ["-y", "@ripleysnest/small-pet-cage-welfare"]
    }
  }
}
```
