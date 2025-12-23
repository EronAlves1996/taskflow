import { Processor } from "./Processor";

export class UppercaseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.toUpperCase();
  }
}
