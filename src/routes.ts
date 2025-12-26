import { FastifyInstance } from "fastify";
import * as file from "./file/routes.js";

const API_PREFIX_ROUTE = "/api";
const API_V1_PREFIX_ROUTE = "/v1";

export function declareApiRoutes(router: FastifyInstance) {
  router.register(
    (app) => {
      registerV1Routes(app);
    },
    { prefix: API_PREFIX_ROUTE }
  );
}

function registerV1Routes(app: FastifyInstance) {
  app.register(
    (v1Router) => {
      file.registerV1Routes(v1Router);
    },
    { prefix: API_V1_PREFIX_ROUTE }
  );
}
