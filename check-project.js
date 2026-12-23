const fs = require("node:fs");

const requiredFiles = ["index.html", "styles.css", "script.js"];
const missing = requiredFiles.filter((file) => !fs.existsSync(file));

if (missing.length > 0) {
  console.error("Не найдены обязательные файлы:", missing.join(", "));
  process.exit(1);
}

const html = fs.readFileSync("index.html", "utf8");
if (!html.includes("<title>") || !html.includes("</html>")) {
  console.error("Проверка HTML не пройдена: проверьте title и закрывающий тег html.");
  process.exit(1);
}

console.log("Проверка пройдена: все обязательные файлы существуют, HTML содержит title.");
