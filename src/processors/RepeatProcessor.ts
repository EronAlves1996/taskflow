import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("repeat")
export class RepeatProcessor extends Processor<string> {
  private times: number;

  constructor({ times }: { times: number }) {
    super();
    if (!times || times <= 0) {
      throw new Error(`Repeat count must be positive (received: ${times})`);
    }
    console.log(times);
    this.times = times;
  }

  process(text: string) {
    return text.repeat(this.times);
  }
}
