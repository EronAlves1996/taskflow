import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./ProcessorRegistry.js";

@ProcessorDefinition("word-count")
export class WordCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text.trim()) {
      return 0;
    }
    return text.split(" ").length;
  }
}
