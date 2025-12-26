import fastify from "fastify";
import { validateUploadedFile } from "./validators/FieldValidationStrategy.ts";
import { BadRequestException } from "../http/exception/BadRequestException.ts";

const HEADER_CONTENT_TYPE = "content-type";
const MISSING_CONTENT_TYPE_MESSAGE = "Missing content-type definition";
const MISSING_FILE_MESSAGE = "File is required";
const FILE_ROUTE_PREFIX = "/file";
const ROOT_ROUTE = "/";

const INVALID_FILE_MESSAGE = "Invalid file";
async function uploadFile(
  req: fastify.FastifyRequest,
  res: fastify.FastifyReply
) {
  const contentType = req.headers[HEADER_CONTENT_TYPE];
  if (!contentType) {
    throw new BadRequestException(MISSING_CONTENT_TYPE_MESSAGE);
  }

  const file = await req.file();
  if (!file) {
    throw new BadRequestException(MISSING_FILE_MESSAGE);
  }

  const valid = await validateUploadedFile(
    { mimetype: file.mimetype, filename: file.filename },
    file.file
  );

  if (!valid) {
    throw new BadRequestException(INVALID_FILE_MESSAGE);
  }

  res.statusCode = 200;
}

export function registerV1Routes(router: fastify.FastifyInstance) {
  router.register(
    (app) => {
      app.post(ROOT_ROUTE, uploadFile);
    },
    { prefix: FILE_ROUTE_PREFIX }
  );
}
