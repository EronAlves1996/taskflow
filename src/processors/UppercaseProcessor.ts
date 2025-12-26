import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("uppercase")
export class UppercaseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.toUpperCase();
  }
}
