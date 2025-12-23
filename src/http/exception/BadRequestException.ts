import { BaseHttpException } from "./BaseHttpException";

export class BadRequestException extends BaseHttpException {
  constructor(message: string) {
    super(message);
  }

  get code(): number {
    return 400;
  }
}
