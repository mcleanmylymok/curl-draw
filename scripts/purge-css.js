const fs = require("node:fs/promises");
const path = require("node:path");
const { PurgeCSS } = require("purgecss");

const projectRoot = path.resolve(__dirname, "..");
const cssSourceDir = path.join(projectRoot, "css");
const cssOutputDir = path.join(cssSourceDir, "purged");

function relativePosixPath(filePath) {
  return path.relative(projectRoot, filePath).split(path.sep).join("/");
}

async function findFiles(directory, extension) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (filePath !== cssOutputDir) {
        files.push(...(await findFiles(filePath, extension)));
      }
    } else if (entry.isFile() && path.extname(entry.name) === extension) {
      files.push(filePath);
    }
  }

  return files.sort();
}

async function buildCss() {
  const cssFiles = (await findFiles(cssSourceDir, ".css")).map(relativePosixPath);
  const contentFiles = [
    "index.html",
    "sketch.js",
    ...(await findFiles(path.join(projectRoot, "packages"), ".js")).map(
      relativePosixPath,
    ),
  ];

  process.chdir(projectRoot);
  const results = await new PurgeCSS().purge({
    content: contentFiles,
    css: cssFiles,
  });

  for (const result of results) {
    const sourcePath = path.resolve(projectRoot, result.file);
    const relativePath = path.relative(cssSourceDir, sourcePath);
    const outputPath = path.join(cssOutputDir, relativePath);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, result.css);
  }

  console.log(`Purged ${results.length} CSS files into css/purged/`);
}

buildCss();
