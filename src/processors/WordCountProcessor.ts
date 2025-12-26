import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("word-count")
export class WordCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text.trim()) {
      return 0;
    }
    return text.split(" ").length;
  }
}
