import Fastify from "fastify";
import config from "./config";
import fastifyMultipart from "@fastify/multipart";
import { declareApiRoutes } from "./routes";
import { errorHandler } from "./http/ErrorHandler";
import "reflect-metadata/lite";

const server = Fastify({ logger: true });
server.register(fastifyMultipart);
server.setErrorHandler(errorHandler);
declareApiRoutes(server);

(async () => {
  try {
    await server.listen({ port: config.serverPort });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
})();
