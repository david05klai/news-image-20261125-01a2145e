import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), resolve(outputDir, "entry.png"));
