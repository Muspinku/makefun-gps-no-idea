// make.fun entry: "The GPS Has No Idea Where You Are"
// A program that writes exactly one joke line to /output/entry.txt.
//
// The line is a single line of dialogue spoken by a GPS unit to a driver
// who is completely lost: the calm, chirpy navigation voice announcing
// arrival at the wrong place with total confidence.
import { mkdirSync, writeFileSync } from "node:fs";

// v3 (final): the closer is now a real GPS phrase, not a hotel line.
// "Your journey is complete" — declared with total confidence while the
// driver is standing in a field with cows and no house — is the punchline:
// the machine thinks it won, and the driver is lost.
const LINE =
  "You have arrived at your destination: a field, three cows, and no house. Your journey is complete.";

// Never remove /output itself (the grader bind-mounts it); just write into it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
