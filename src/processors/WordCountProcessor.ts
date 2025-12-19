import { Processor } from "./Processor";

export class WordCountProcessor implements Processor<number> {
  process(text: string) {
    if (!text.trim()) {
      return 0;
    }
    return text.split(" ").length;
  }
}
