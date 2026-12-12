// The little amber light blinks its apology in Morse nobody asked for.
// Publishes the router's one-line excuse for the dropped connection.
import fs from "node:fs";
import path from "node:path";

const routerConfession = {
  outputFile: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 200,
  excuse:
    "Forgive me: the neighbour's microwave, 43 devices updating at once, and one heroic blinking light — I didn't drop your call, I briefly retired from it.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("excuse must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`excuse exceeds ${cap} characters`);
  }
  return trimmed;
}

function publishExcuse(): void {
  const text = validate(routerConfession.excuse, routerConfession.characterCap);
  fs.mkdirSync(path.dirname(routerConfession.outputFile), { recursive: true });
  fs.writeFileSync(routerConfession.outputFile, `${text}\n`, "utf8");
}

publishExcuse();
