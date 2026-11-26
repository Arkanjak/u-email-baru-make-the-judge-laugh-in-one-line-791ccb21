// The entry is a single line; the output file holds exactly that line.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My dog learned to open doors, so now I knock on my own house " +
  "and he pretends he's not home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
