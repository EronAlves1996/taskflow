import fastify from "fastify";
import { BaseHttpException } from "./exception/BaseHttpException.ts";
import { getLogger } from "../o11y/logger.ts";

const logger = getLogger("error-handler");

export function createErrorHandler(
  defaultHandler: (
    error: Error,
    req: fastify.FastifyRequest,
    res: fastify.FastifyReply
  ) => void
) {
  return async (
    error: Error,
    req: fastify.FastifyRequest,
    res: fastify.FastifyReply
  ) => {
    if (error instanceof BaseHttpException) {
      res.status(error.code).send(error.bodyMessage);
      return;
    }

    if ("statusCode" in error) {
      return defaultHandler(error, req, res);
    }

    logger.error("An error occurred: ", error);

    res.statusCode = 500;
  };
}
