export abstract class BaseHttpException extends Error {
  abstract get code(): number;
  get bodyMessage(): { message: string } {
    return {
      message: this.message,
    };
  }
}
