import fs from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(input).find((name) => name.endsWith(".in"));
let text = fs.readFileSync(input + "/" + file, "utf8");
if (!text.endsWith("\n")) text += "\n";
fs.writeFileSync(
  output + "/" + file.replace(".in", ".out"),
  text.replace(/[a-z]/gi, (c) =>
    c < "a" ? c.toLowerCase() : c.toUpperCase(),
  ),
);
