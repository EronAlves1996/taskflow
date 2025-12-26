import { Processor } from "./Processor";
import { ProcessorDefinition } from "./ProcessorRegistry";

@ProcessorDefinition("unicode-char-count")
export class UnicodeCharCountProcessor extends Processor<number> {
  process(text: string) {
    if (!text) {
      return 0;
    }

    return [...text].length;
  }
}
