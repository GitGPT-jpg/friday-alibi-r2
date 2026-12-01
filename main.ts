// The Friday Afternoon Alibi — entry for u-ronigrv-the-friday-afternoon-alibi-aa9a426d.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt only; it never
// writes into the repository directory (the grading sandbox mounts /bot
// read-only, so any write there would fail with EACCES).
const fs = require("node:fs");
const path = require("node:path");

const ENTRY = "Good news: I found the bug. Bad news: I introduced it, at 4:58pm on a Friday. The fix is scheduled for Monday, pending my courage. So is my apology."; // 148 chars — gate is 1–160.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
