// Entrypoint: emit the umbrella's one-line excuse to
// /output/entry.txt.
//
// The joke: the umbrella did not get lost, it left. Its owner
// only remembers it when they are already getting wet, so it
// moved in with the taxi driver who found it in the back seat.
// "Picks me up" does double duty: the driver literally picks
// the umbrella up, and unlike the owner, he shows up when it
// rains. That reciprocity twist is the excuse, in the
// umbrella's own deadpan voice, inside the 280-character gate.
// Revised from "I found someone who appreciates me" (too
// generic, any object could say it) to the taxi-driver version,
// which only an umbrella abandoned in a cab could say.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "You only remember me when you're already getting wet, " +
  "so I moved in with the taxi driver — at least he picks " +
  "me up when it rains.";

const line = excuse.split(/\s+/).join(" ").trim();
// The gate is one English line: no links, no lists, no breaks.
if (
  line.length < 1 ||
  line.length > 280 ||
  line.includes("\n") ||
  /https?:\/\//.test(line)
) {
  throw new Error(
    `entry must be one line of 1-280 characters, ` +
      `got ${line.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
