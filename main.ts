import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function entryText(): string {
  return "I heard you tell your boss the WiFi never lets you down, so I dropped you mid-sentence to correct the record.";
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

let outputPath: string;
if (process.env.MAKEFUN_OUTPUT_DIR) {
  outputPath = join(resolve(process.env.MAKEFUN_OUTPUT_DIR), "entry.txt");
} else if (process.env.OUTPUT_PATH) {
  outputPath = resolve(process.env.OUTPUT_PATH);
} else if (process.argv[2]) {
  const target = resolve(process.cwd(), process.argv[2]);
  outputPath = existsSync(target) && statSync(target).isDirectory()
    ? join(target, "entry.txt")
    : target;
} else {
  outputPath = "/output/entry.txt";
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entryText(), "utf8");
