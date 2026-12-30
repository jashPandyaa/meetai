/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const dist = path.join(__dirname, "../node_modules/@inngest/agent-kit/dist");

for (const file of fs.readdirSync(dist).filter((f) => /\.c?js$/.test(f))) {
  const ext = file.endsWith(".cjs") ? ".cjs" : ".js";
  const full = path.join(dist, file);
  const code = fs.readFileSync(full, "utf8").replace(
    /(["'])inngest\/(components\/InngestFunction|helpers\/errors)\1/g,
    (_, q, sub) => `${q}../../../inngest/${sub}${ext}${q}`
  );
  fs.writeFileSync(full, code);
}