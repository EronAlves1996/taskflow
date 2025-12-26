import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("unicode-char-count")
export class UnicodeCharCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text) {
      return 0;
    }

    return [...text].length;
  }
}
