import * as dotenv from "dotenv";

dotenv.config();

const processServerPort = process.env.SERVER_PORT,
  parsedServerPort = processServerPort && parseInt(processServerPort);

export const serverPort = Number.isFinite(parsedServerPort)
  ? Number(parsedServerPort)
  : 3000;

export const logLevel = process.env.LOG_LEVEL || "info";
