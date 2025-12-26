import { Processor } from "./Processor";
import { ProcessorDefinition } from "./ProcessorRegistry";

@ProcessorDefinition("reverse")
export class ReverseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.split("").reverse().join("");
  }
}
