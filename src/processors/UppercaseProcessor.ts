import { Processor } from "./Processor";
import { ProcessorDefinition } from "./ProcessorRegistry";

@ProcessorDefinition("uppercase")
export class UppercaseProcessor extends Processor {
  process(text: string) {
    if (!text) {
      return text;
    }
    return text.toUpperCase();
  }
}
