const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const root = path.resolve(__dirname, "..");
const worker = path.join(root, "sw.js");
const source = fs.readFileSync(worker, "utf8");
const field = /const VERSION = "[^"]+";/;
const files = JSON.parse(source.match(/const ASSETS = (\[[\s\S]*?\]);/)[1]);
const hash = crypto.createHash("sha256");
hash.update(source.replace(field, 'const VERSION = "";'));
for (const file of files) {
  const data = fs.readFileSync(path.join(root, file));
  hash.update(file + "\0" + data.length + "\0");
  hash.update(data);
}
const version = hash.digest("hex").slice(0, 20);
const updated = source.replace(field, 'const VERSION = "' + version + '";');
if (process.argv.includes("--check")) {
  if (source !== updated) {
    console.error("Offline-Release veraltet: npm run offline:version ausführen.");
    process.exitCode = 1;
  } else console.log("Offline-Release geprüft: " + version);
} else {
  fs.writeFileSync(worker, updated);
  console.log("Offline-Release: " + version);
}
