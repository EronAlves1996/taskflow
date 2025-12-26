import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./ProcessorRegistry.js";

@ProcessorDefinition("uppercase")
export class UppercaseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.toUpperCase();
  }
}
