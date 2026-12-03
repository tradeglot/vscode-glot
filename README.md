# Glot for Visual Studio Code

Glot trading language support for VS Code: syntax highlighting for `.glot` files and the Glot language server (diagnostics with `GLT-` codes, completion, hover).

> **Status: planned for a later Glot release, in development.** The extension is not on the Marketplace. The language server comes from the `glot` command line tool, which is not publicly released yet.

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

License: Apache 2.0. Contributions need a signed [CLA](CLA.md); see [CONTRIBUTING.md](CONTRIBUTING.md). Names and logos: [TRADEMARKS.md](TRADEMARKS.md).
