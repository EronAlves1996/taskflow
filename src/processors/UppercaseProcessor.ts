import { Processor } from "./Processor";

export class UppercaseProcessor implements Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.toUpperCase();
  }
}
