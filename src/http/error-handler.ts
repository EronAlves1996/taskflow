import fastify from "fastify";
import { BaseHttpException } from "./exception/BaseHttpException.ts";

export async function errorHandler(
  error: Error,
  _: fastify.FastifyRequest,
  res: fastify.FastifyReply
) {
  if (error instanceof BaseHttpException) {
    res.status(error.code).send(error.bodyMessage);
    return;
  }

  res.statusCode = 500;
}
