import Fastify from "fastify";
import fastifyMultipart from "@fastify/multipart";
import { errorHandler } from "./http/ErrorHandler.js";
import "reflect-metadata/lite";
import { readdir } from "node:fs/promises";
import { ProcessorRegistry } from "./processors/ProcessorRegistry.js";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { declareApiRoutes } from "./routes.js";
import { serverPort } from "./config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = Fastify({ logger: true });
server.register(fastifyMultipart);
server.setErrorHandler(errorHandler);
declareApiRoutes(server);

const PROCESSORS_PATH = "processors";
async function registerProcessors() {
  const processorModules = await readdir(resolve(__dirname, PROCESSORS_PATH));
  for (const module of processorModules) {
    const moduleContent = await import(
      resolve(__dirname, PROCESSORS_PATH, module)
    );
    for (const func of moduleContent) {
      ProcessorRegistry.register(func);
    }
  }
}

(async () => {
  try {
    await registerProcessors();
    await server.listen({ port: serverPort });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
})();
