import { Processor } from "./Processor";

export class UnicodeCharCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text) {
      return 0;
    }

    return [...text].length;
  }
}
