import diagnostics_channel from "node:diagnostics_channel";
const channelError = diagnostics_channel.channel("error");
const channelInfo = diagnostics_channel.channel("info");
const channelWarn = diagnostics_channel.channel("warn");
const channelHttp = diagnostics_channel.channel("http");
import fs from "node:fs";
import path from "node:path";

const pathLog = path.resolve(process.cwd(), "./src/logging/application.log");
let writeStream = fs.createWriteStream(pathLog, {
  flags: "a",
  encoding: "utf8",
});

const truncateLogFile = async () => {
  const stats = await fs.promises.stat(pathLog);
  const size = (stats.size / (1024 * 1024)).toFixed(2);
  if (size > 50) {
    const reading = fs.createReadStream(pathLog, {
      encoding: "utf8",
    });
    reading.read();
    const temp = [];
    reading.on("data", (chunk) => {
      const data = chunk.toString("utf8").trim();
      const parsing = JSON.parse(data);
      temp.push(parsing);
    });

    const newLine = temp.slice(Math.floor(temp.length / 2));

    reading.on("end", () => {
      reading.destroy();
      for (const element of newLine) {
        writeStream.write(JSON.stringify(element, null, 2), (err) => {
          if (err) {
            console.log("Failed to write log : ", err);
          }
        });
      }
      writeStream.end();
    });
    await new Promise((resolve) => setTimeout(resolve(), 100));
    writeStream = fs.createWriteStream(pathLog, {
      flags: "a",
      encoding: "utf8",
    });
  }
  return;
};

setInterval(() => {
  truncateLogFile();
}, 604800);

const writeLogFile = (level, message) => {
  const { request_id, msg } = message;
  const log = { level, message: msg, request_id };
  writeStream.write(JSON.stringify(log, null, 2) + "\n", (err) => {
    if (err) {
      console.log("Failed to write log : ", err);
    }
  });
  return;
};

channelInfo.subscribe((message, name) => writeLogFile(name, message));
channelError.subscribe((message, name) => writeLogFile(name, message));
channelWarn.subscribe((message, name) => writeLogFile(name, message));
channelHttp.subscribe((message, name) => writeLogFile(name, message));

export { channelInfo, channelError, channelHttp, channelWarn };
