// Tell a Whole Story in 32 Characters — make.fun entry.
// The entry is a single Wi-Fi network name: a deadpan one-liner in which
// the router outlasts a marriage. Three beats in one breath:
//   setup  "My WiFi"      — the situation: a home network, a passer-by's list
//   turn   "outlived"     — the twist: the router endured something
//   landing "my marriage" — the reframe: what died was a whole relationship
// The final word reframes everything before it: the survivor of the
// marriage is a router. Winner of a blind pairwise bracket over 8
// candidates (beat "She left me for faster WiFi", "Our WiFi survived
// the divorce", "My husband left. The WiFi didn't") on joke-first,
// story, freshness, and tightness. 28 characters, no trailing newline,
// so the file on disk is exactly the name the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";

// One beat per part; joining with single spaces keeps the count exact.
const BEATS = ["My WiFi", "outlived", "my marriage"];
const LINE = BEATS.join(" ");

// Hard gate guard: the sealed scorer only accepts 1–32 characters.
// Fail loudly here rather than ever shipping an over-long name.
if (LINE.length < 1 || LINE.length > 32) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-32: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
