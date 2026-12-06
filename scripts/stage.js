const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const www = path.join(root, "www");
fs.rmSync(www, { recursive: true, force: true });

function copy(rel) {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) return;
  fs.cpSync(src, path.join(www, rel), { recursive: true });
}

["index.html", "manifest.json", "service-worker.js", "icon-192.png", "icon-512.png", "models", "audio"].forEach(copy);
console.log("www papkasi tayyor");
