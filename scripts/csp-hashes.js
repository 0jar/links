const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const pagesDir = path.join(process.cwd(), ".next", "server", "pages");
const outFile = path.join(process.cwd(), "csp-hashes.json");

function collectHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectHtmlFiles(fullPath));
    } else if (entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

const hashes = new Set();

for (const file of collectHtmlFiles(pagesDir)) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const [, attrs, body] = match;
    if (
      !body ||
      /\bsrc=/i.test(attrs) ||
      /type=["']application\/(ld\+)?json["']/i.test(attrs)
    ) {
      continue;
    }
    const digest = crypto
      .createHash("sha256")
      .update(body, "utf8")
      .digest("base64");
    hashes.add(`'sha256-${digest}'`);
  }
}

fs.writeFileSync(outFile, `${JSON.stringify([...hashes].sort(), null, 2)}\n`);
