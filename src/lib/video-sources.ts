import { statSync } from "node:fs";
import { join } from "node:path";

/** Build-time only: public video paths, smallest file first (WebM is not always smaller). */
export function smallestFirst(...paths: string[]): string {
  const size = (path: string) => statSync(join(process.cwd(), "public", path)).size;
  return [...paths].sort((a, b) => size(a) - size(b)).join(" ");
}
