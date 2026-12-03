// Finds the glot command line tool: the glot.path setting, then GLOT_BIN, then PATH.
import { accessSync, constants } from "node:fs";
import { delimiter, join } from "node:path";

export function findGlot(
  setting: string,
  env: NodeJS.ProcessEnv,
  platform: string = process.platform,
  exists: (file: string) => boolean = (f) => {
    try {
      accessSync(f, constants.X_OK);
      return true;
    } catch {
      return false;
    }
  },
): string | null {
  for (const explicit of [setting, env.GLOT_BIN]) {
    if (explicit) return exists(explicit) ? explicit : null;
  }
  const name = platform === "win32" ? "glot.exe" : "glot";
  for (const dir of (env.PATH ?? "").split(platform === "win32" ? ";" : delimiter)) {
    if (dir && exists(join(dir, name))) return join(dir, name);
  }
  return null;
}
