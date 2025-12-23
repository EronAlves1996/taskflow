import { FastifyReply, FastifyRequest } from "fastify";
import { BaseHttpException } from "./exception/BaseHttpException";

export async function errorHandler(
  error: Error,
  _: FastifyRequest,
  res: FastifyReply
) {
  if (error instanceof BaseHttpException) {
    res.status(error.code).send(error.bodyMessage);
    return;
  }

  res.statusCode = 500;
}
