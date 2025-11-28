const fs = require("fs");
const path = require("path");

/**
 * Recursively copy a directory (if it exists).
 */
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;

  fs.mkdirSync(dest, { recursive: true });

  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const projectRoot = process.cwd();

// Match what the original xcopy commands were doing:
// xcopy .next\static .next\standalone\.next\static /E /I /Y
// xcopy public .next\standalone\public /E /I /Y
const staticSrc = path.join(projectRoot, ".next", "static");
const staticDest = path.join(
  projectRoot,
  ".next",
  "standalone",
  ".next",
  "static",
);

const publicSrc = path.join(projectRoot, "public");
const publicDest = path.join(projectRoot, ".next", "standalone", "public");

copyDir(staticSrc, staticDest);
copyDir(publicSrc, publicDest);


