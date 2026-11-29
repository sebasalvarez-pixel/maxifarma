import { readFile } from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

/** Logo del directorio public como data URI (para ImageResponse). */
export async function publicDataUri(file: string, mime: string) {
  const buf = await readFile(path.join(process.cwd(), "public", file));
  return `data:${mime};base64,${buf.toString("base64")}`;
}
