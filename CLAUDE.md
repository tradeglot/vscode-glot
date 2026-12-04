# vscode-glot: rules for AI agents and developers

VS Code extension for Glot: TextMate grammar, language configuration, and a client that starts `glot lsp` (stdio).

## Commands

| Task                        | Command                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Check before reporting done | `just check` (format, lint, typecheck, tests, repository checks)                                                         |
| Build                       | `pnpm build` (CommonJS into `out/`, which VS Code loads)                                                                 |
| Tests                       | `pnpm test` (grammar covers all 37 keywords; binary lookup)                                                              |
| Release (maintainers)       | push tag `vX.Y.Z` = package.json version; `.github/workflows/release.yml` publishes when `VSCE_PAT` / `OVSX_PAT` are set |

## Layout

| Path                            | Responsibility                                                   |
| ------------------------------- | ---------------------------------------------------------------- |
| `src/extension.ts`              | Activation, language client, restart command                     |
| `src/server.ts`                 | `findGlot`: `glot.path`, then `GLOT_BIN`, then PATH              |
| `syntaxes/glot.tmLanguage.json` | Highlighting; keywords follow grammar 0.3 (`test/keywords.json`) |
| `language-configuration.json`   | Comments, brackets, indentation                                  |

## Rules

- The extension never bundles the Glot engine; it talks only to the separately installed `glot` tool.
- Keep the keyword list in step with the public grammar when the language changes.
- Public repository rules: no internal paths, records or plan details (`python3 scripts/check_public.py`).
- Docs, comments and commits in US English. Do not read `pnpm-lock.yaml`, `out/`, `node_modules/`.
