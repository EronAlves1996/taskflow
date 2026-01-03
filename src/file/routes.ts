import fastify from "fastify";
import { validateUploadedFile } from "./validators/FieldValidationStrategy.ts";
import { BadRequestException } from "../http/exception/BadRequestException.ts";
import Type from "typebox";
import { addToQueue } from "./queue.ts";
import { MultipartFields, MultipartFile } from "@fastify/multipart";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";

const HEADER_CONTENT_TYPE = "content-type";
const MISSING_CONTENT_TYPE_MESSAGE = "Missing content-type definition";
const MISSING_FILE_MESSAGE = "File is required";
const FILE_FIELD_NAME = "file";
const FIELD_TYPE = "field";
const FILE_ROUTE_PREFIX = "/file";
const ROOT_ROUTE = "/";
const INVALID_FILE_MESSAGE = "Invalid file";
const INVALID_PROCESSOR_MESSAGE = "invalid target processor";
const FORM_DATA_PROCESSOR_KEY = "targetProcessor";
const MISSING_PROCESSOR_KEY_MESSAGE = "targetProcessor is required";
const TEMPORARY_FILE_PATH = "/tmp";
const HTTP_STATUS_ACCEPTED = 202;

function unwrapFormFields(fields: MultipartFields): Record<string, unknown> {
  return Object.entries(fields)
    .filter(([name]) => name !== FILE_FIELD_NAME)
    .filter(([_, value]) => Boolean(value))
    .reduce((acc, [k, v]) => {
      if (v && !Array.isArray(v) && v.type === FIELD_TYPE) {
        acc[k as keyof typeof acc] = v.value;
      }
      return acc;
    }, Object.create(Object.prototype));
}

async function saveFileToDisk(file: MultipartFile) {
  const filePath = path.resolve(TEMPORARY_FILE_PATH, file.filename);
  await pipeline(file.file, createWriteStream(filePath));
}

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

  const attributes = unwrapFormFields(file.fields);

  const targetProcessor = attributes[FORM_DATA_PROCESSOR_KEY];

  if (!targetProcessor) {
    throw new BadRequestException(MISSING_PROCESSOR_KEY_MESSAGE);
  }

  if (typeof targetProcessor !== "string") {
    throw new BadRequestException(INVALID_PROCESSOR_MESSAGE);
  }

  await saveFileToDisk(file);
  const jobId = await addToQueue({
    fileName: file.filename,
    processorAttributes: attributes,
    targetProcessor,
    status: "PENDING",
  });

  res.statusCode = HTTP_STATUS_ACCEPTED;
  return { jobId };
}

const FileJobSchema = Type.Object({
  targetProcessor: Type.String({
    readOnly: true,
    minLength: 1,
    maxLength: 50,
  }),
  processorAttributes: Type.Record(Type.String(), Type.Any()),
});

export function registerV1Routes(router: fastify.FastifyInstance) {
  router.register(
    (app) => {
      app.post(ROOT_ROUTE, uploadFile);
    },
    { prefix: FILE_ROUTE_PREFIX }
  );
}
