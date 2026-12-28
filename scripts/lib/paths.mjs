// The root of the repository, whatever directory a script is started from.
import path from "node:path";
import { fileURLToPath } from "node:url";

export const rootDir = fileURLToPath(new URL("../..", import.meta.url));

export const fromRoot = (...parts) => path.join(rootDir, ...parts);
