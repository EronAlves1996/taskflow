require("dotenv").config();

const processServerPort = process.env.SERVER_PORT,
  parsedServerPort = processServerPort && parseInt(processServerPort),
  serverPort = Number.isFinite(parsedServerPort)
    ? Number(parsedServerPort)
    : 3000;

export default {
  logLevel: process.env.LOG_LEVEL || "info",
  serverPort,
};
