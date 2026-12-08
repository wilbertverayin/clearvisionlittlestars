import fs from "node:fs";
import path from "node:path";

/** True when the clinic-supplied file exists in public/. Checked at build time (static export). */
export function hasPublicFile(publicPath: string) {
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}
