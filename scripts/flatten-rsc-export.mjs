import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("out");

if (!fs.existsSync(outDir)) {
  console.error("flatten-rsc-export: out/ directory not found.");
  process.exit(1);
}

let copied = 0;

function collectTxtFiles(dir, rootDir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectTxtFiles(fullPath, rootDir);
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      const relParts = path.relative(rootDir, fullPath).split(path.sep);
      if (relParts.length > 1) {
        const flatName = relParts.join(".");
        const target = path.join(rootDir, flatName);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(fullPath, target);
          copied += 1;
        }
      }
    }
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      collectTxtFiles(fullPath, dir);
    } else {
      walk(fullPath);
    }
  }
}

walk(outDir);
console.log(`flatten-rsc-export: copied ${copied} dot-notation RSC payload files.`);
