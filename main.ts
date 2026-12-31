import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts one case at /input and expects the answer in /output.
// Outside a container the same directories arrive as environment variables.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entries = readdirSync(inputDir).sort();
const inputName = entries.find((name) => name.endsWith(".in")) ?? entries[0];
const outputName = inputName.replace(/\.in$/, ".out");

// Scan bytes, not decoded text. The only bytes with meaning are LF (10),
// double-quote (34) and comma (44); none of them can occur inside a
// multi-byte UTF-8 sequence, so every other character -- wide commas and
// quotes, a byte-order mark, NUL, U+2028 and friends -- is inert.
const data = readFileSync(join(inputDir, inputName));

const counts: number[] = [];
let fields = 1;
let inQuotes = false;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte > 44) continue;
  if (byte === 10) {
    // LF is the only line ending. An empty line still has one field, and
    // the quote flag never carries into the next line.
    counts.push(fields);
    fields = 1;
    inQuotes = false;
  } else if (byte === 34) {
    if (inQuotes && data[i + 1] === 34) {
      // A doubled double-quote inside quotes is one literal quote:
      // consume both and stay inside.
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else if (byte === 44 && !inQuotes) {
    fields++;
  }
}

// The brief ends every line, the last one included, with an LF, so this
// only guards a final line that somehow lacks one; it never adds a line
// after a trailing LF.
if (data.length > 0 && data[data.length - 1] !== 10) {
  counts.push(fields);
}

writeFileSync(
  join(outputDir, outputName),
  counts.length === 0 ? "" : counts.join("\n") + "\n",
);
