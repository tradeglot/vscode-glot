<!-- tradeglot:header -->
<div align="center">

# Glot for Visual Studio Code

**Glot language support for VS Code: syntax highlighting and the Glot language server.**

[![Status](https://img.shields.io/badge/status-planned-lightgrey)](#status)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue)](LICENSE)
[![Part of TradeGlot](https://img.shields.io/badge/part%20of-TradeGlot-0b1f3a)](https://github.com/tradeglot)

[Language spec](https://github.com/tradeglot/glot-spec) · [All repositories](https://github.com/tradeglot) · [tradeglot.com](https://tradeglot.com)

</div>
<!-- /tradeglot:header -->

Glot trading language support for VS Code: syntax highlighting for `.glot` files and the Glot language server (diagnostics with `GLT-` codes, completion, hover).

<a id="status"></a>

> **Status: preview, in development.** Highlighting works on its own. The language server comes from the `glot` command line tool, which is not publicly released yet, so diagnostics, completion and hover need a local build of it.

## How it works

- Highlighting comes from a TextMate grammar ([`syntaxes/glot.tmLanguage.json`](syntaxes/glot.tmLanguage.json)) and works on its own.
- Diagnostics, completion and hover come from `glot lsp`, started over stdio. The extension looks for `glot` in the `glot.path` setting, then `GLOT_BIN`, then `PATH`.
- Command: **Glot: Restart Language Server**.

## Develop

```bash
pnpm install
pnpm build          # compiles src/ to out/
just check
```

Open this folder in VS Code and press F5 to start an Extension Development Host.

## Release

The [release workflow](.github/workflows/release.yml) bundles the extension, packages a `.vsix` and publishes it to the VS Code Marketplace (publisher `tradeglot`) and Open VSX. It runs when a maintainer pushes a tag `vX.Y.Z` equal to the `version` in `package.json`, or by hand. Each store needs a repository secret: `VSCE_PAT` (Azure DevOps token with the Marketplace Manage scope) and `OVSX_PAT` (Open VSX access token). While a secret is missing, that store is skipped and the `.vsix` is still attached to the run.

License: Apache 2.0. Contributions need a signed [CLA](CLA.md); see [CONTRIBUTING.md](CONTRIBUTING.md). Names and logos: [TRADEMARKS.md](TRADEMARKS.md).

<!-- tradeglot:footer -->

## Part of the Glot language project

Glot is the trading language of [TradeGlot](https://tradeglot.com), the platform that connects traders' accounts, code and AI tools in one place. Glot brings Pine Script and MQL ideas into one deterministic, AI-friendly language; try it in [Glot Studio (Beta)](https://studio-preview.tradeglot.com/). Everything here is in development and may change before 1.0.

<details>
<summary>All open repositories</summary>

| Area                   | Repository                                                                    | What it is                                         |
| ---------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------- |
| Language and standards | [glot-spec](https://github.com/tradeglot/glot-spec)                           | The language specification and grammar             |
|                        | [tgs](https://github.com/tradeglot/tgs)                                       | TradeGlot Standards and conformance suites         |
| Formats and protocols  | [glot-engine-protocol](https://github.com/tradeglot/glot-engine-protocol)     | Front end to engine protocol and TypeScript client |
|                        | [glot-report-schema](https://github.com/tradeglot/glot-report-schema)         | Backtest report format and validator               |
|                        | [glot-candle-format](https://github.com/tradeglot/glot-candle-format)         | Market data format and Python library              |
| Building blocks        | [glot-charts](https://github.com/tradeglot/glot-charts)                       | Financial chart library for the web                |
|                        | [glot-extension-api](https://github.com/tradeglot/glot-extension-api)         | API for Glot Studio extensions                     |
|                        | [glot-extension-samples](https://github.com/tradeglot/glot-extension-samples) | Sample extensions                                  |
|                        | [glot-studio](https://github.com/tradeglot/glot-studio)                       | Open web IDE for Glot                              |
|                        | [glot-sdk](https://github.com/tradeglot/glot-sdk)                             | TypeScript, Python and Go SDKs                     |
| AI and learning        | [glot-mcp](https://github.com/tradeglot/glot-mcp)                             | MCP server interface for AI assistants             |
|                        | [mcp-hub](https://github.com/tradeglot/mcp-hub)                               | Hosted TradeGlot MCP server: setup and tools       |
|                        | [glot-skills](https://github.com/tradeglot/glot-skills)                       | Agent Skills for writing Glot                      |
|                        | [glot-examples](https://github.com/tradeglot/glot-examples)                   | Sample indicators and strategies                   |
|                        | **vscode-glot** (this repository)                                             | VS Code extension                                  |

</details>
<!-- /tradeglot:footer -->
