import { BaseHttpException } from "./BaseHttpException.js";

export class BadRequestException extends BaseHttpException {
  constructor(message: string) {
    super(message);
  }

  get code(): number {
    return 400;
  }
}
