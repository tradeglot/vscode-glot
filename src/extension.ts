// Starts the Glot language server (`glot lsp`, stdio) for .glot files.
import * as vscode from "vscode";
import {
  LanguageClient,
  TransportKind,
  type LanguageClientOptions,
} from "vscode-languageclient/node";
import { findGlot } from "./server";

let client: LanguageClient | undefined;

async function start(context: vscode.ExtensionContext): Promise<void> {
  const setting = vscode.workspace.getConfiguration("glot").get<string>("path", "");
  const glot = findGlot(setting, process.env);
  if (!glot) {
    void vscode.window.showWarningMessage(
      "Glot: the glot command line tool was not found. Set glot.path or GLOT_BIN. Syntax highlighting still works.",
    );
    return;
  }
  const serverOptions = { command: glot, args: ["lsp"], transport: TransportKind.stdio };
  const clientOptions: LanguageClientOptions = {
    documentSelector: [
      { scheme: "file", language: "glot" },
      { scheme: "untitled", language: "glot" },
    ],
  };
  client = new LanguageClient("glot", "Glot Language Server", serverOptions, clientOptions);
  context.subscriptions.push(client);
  await client.start();
}

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  context.subscriptions.push(
    vscode.commands.registerCommand("glot.restartServer", async () => {
      await client?.stop();
      client = undefined;
      await start(context);
    }),
  );
  await start(context);
}

export async function deactivate(): Promise<void> {
  await client?.stop();
}
