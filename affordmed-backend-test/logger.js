const fs = require("fs");

function log(level, message) {
  const text = `${new Date().toISOString()} [${level}] ${message}\n`;
  fs.appendFileSync("app.log", text);
}

module.exports = {
  info: (msg) => log("INFO", msg),
  error: (msg) => log("ERROR", msg)
};