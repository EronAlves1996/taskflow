import { MultipartFile } from "@fastify/multipart";
import { BadRequestException } from "../../http/exception/BadRequestException.js";
import { text } from "node:stream/consumers";
import path from "node:path";

type MetadataOptions = {
  mimetype: string;
  filename: string;
};

const SUFIX_TXT = ".txt";
const SUFIX_JSON = ".json";
const UNSUPPORTED_FILE_TYPE = "Unsupported file type";

export async function validateUploadedFile(
  { filename }: MetadataOptions,
  buffer: MultipartFile["file"]
) {
  const ext = path.extname(filename);

  if (ext === SUFIX_TXT) {
    function checkBufferTextPlain(_: MultipartFile["file"]) {
      return true;
    }
    return checkBufferTextPlain(buffer);
  }

  if (ext === SUFIX_JSON) {
    async function checkBufferJson(buffer: MultipartFile["file"]) {
      const readed = await text(buffer);
      try {
        JSON.parse(readed);
        return true;
      } catch {
        return false;
      }
    }
    return await checkBufferJson(buffer);
  }

  throw new BadRequestException(UNSUPPORTED_FILE_TYPE);
}
