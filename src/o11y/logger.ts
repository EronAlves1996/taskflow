import winston from "winston";
import { logLevel } from "../config.ts";

const logger = winston.createLogger({
  level: logLevel,
  format: winston.format.json(),
  transports: [new winston.transports.Console({ level: logLevel })],
});

export const getLogger = (meta: string) =>
  logger.child({ defaultMeta: { service: meta } });
