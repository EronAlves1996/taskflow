import { Processor } from "./Processor";

export class WordCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text.trim()) {
      return 0;
    }
    return text.split(" ").length;
  }
}
