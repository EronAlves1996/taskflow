const start = process.hrtime();

import Fastify from "fastify";
import fastifyMultipart from "@fastify/multipart";
import "reflect-metadata/lite";
import { createErrorHandler } from "./http/error-handler.ts";
import { ProcessorRegistry } from "./processors/processor-registry.ts";
import { readdir } from "node:fs/promises";
import { serverPort } from "./config.ts";
import { declareApiRoutes } from "./routes.ts";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { connectRedis } from "./redis.ts";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import "./workers/FileProcessorWorker.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = Fastify({
  logger: true,
}).withTypeProvider<TypeBoxTypeProvider>();

server.register(fastifyMultipart);
server.setErrorHandler(createErrorHandler(server.errorHandler));
declareApiRoutes(server);

const PROCESSORS_PATH = "processors";
const TYPESCRIPT_DECLARATION_FILE_EXTENSION = "d.ts";
const TEST_FILE_EXTENSION = "test.ts";
const JS_SOURCEMAP = ".js.map";
const DISALLOWED_MODULE_FILES = [
  TYPESCRIPT_DECLARATION_FILE_EXTENSION,
  TEST_FILE_EXTENSION,
  JS_SOURCEMAP,
];

async function registerProcessors() {
  const processorModules = await readdir(resolve(__dirname, PROCESSORS_PATH));
  for (const module of processorModules) {
    if (DISALLOWED_MODULE_FILES.some(module.includes.bind(module))) {
      continue;
    }
    const moduleContent = await import(
      resolve(__dirname, PROCESSORS_PATH, module)
    );
    for (const func in moduleContent) {
      ProcessorRegistry.register(moduleContent[func]);
    }
  }
}

(async () => {
  try {
    await registerProcessors();
    await connectRedis();

    server.listen({ port: serverPort }, (err, address) => {
      if (err) {
        server.log.error(err);
        process.exit(1);
      }

      // Calculate the time difference
      const end = process.hrtime(start);
      // Convert to milliseconds: seconds * 1000 + nanoseconds / 1e6
      const startupTimeInMs = (end[0] * 1000 + end[1] / 1e6).toFixed(3);

      server.log.info(
        `Server listening on ${address}. Startup time: ${startupTimeInMs}ms`
      );
    });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
})();
