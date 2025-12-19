import { Processor } from "./Processor";

export class ReverseProcessor implements Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.split("").reverse().join("");
  }
}
