const fs = require("fs/promises");
const path = require("path");

const logFile = path.join(process.cwd(), "logs", "server.log");

async function logEvent(level, message, meta = {}) {
  await fs.mkdir(path.dirname(logFile), { recursive: true });
  const line = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    message,
    meta
  });
  await fs.appendFile(logFile, `${line}\n`, "utf8");
}

module.exports = { logEvent };
