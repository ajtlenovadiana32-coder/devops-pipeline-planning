const fs = require("node:fs");
const path = require("node:path");

const output = path.join(process.cwd(), "dist");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of ["index.html", "styles.css", "script.js"]) {
  if (!fs.existsSync(file)) {
    console.error(`Невозможно собрать проект: отсутствует ${file}`);
    process.exit(1);
  }
  fs.copyFileSync(file, path.join(output, file));
}

console.log("Сборка завершена. Файлы находятся в папке dist/.");
