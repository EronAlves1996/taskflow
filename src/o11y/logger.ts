import winston from "winston";
import config from "../config";

const logger = winston.createLogger({
  level: config.logLevel,
  format: winston.format.json(),
  transports: [new winston.transports.Console({ level: config.logLevel })],
});

export const getLogger = (meta: string) =>
  logger.child({ defaultMeta: { service: meta } });
