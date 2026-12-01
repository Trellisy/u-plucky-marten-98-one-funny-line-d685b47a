import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — one line, 1–200 characters.
// A standalone one-liner: setup (asking the GPS for the fastest route to
// adulthood) and payoff ("recalculating") from an angle the reader does
// not see coming. Every word earns its place; it reads well out loud.
const LINE =
  "I asked the GPS for the fastest route to adulthood and it just sighed and said 'recalculating'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
