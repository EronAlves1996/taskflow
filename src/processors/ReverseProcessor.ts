import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./ProcessorRegistry.js";

@ProcessorDefinition("reverse")
export class ReverseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.split("").reverse().join("");
  }
}
