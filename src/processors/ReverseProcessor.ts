import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("reverse")
export class ReverseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.split("").reverse().join("");
  }
}
