import { Processor } from "./Processor";
import { ProcessorDefinition } from "./ProcessorRegistry";

@ProcessorDefinition("repeat")
export class RepeatProcessor extends Processor<string> {
  private times: number;

  constructor(times: number) {
    super();
    if (times <= 0) {
      throw new Error(`Repeat count must be positive (received: ${times})`);
    }
    this.times = times;
  }

  process(text: string) {
    return text.repeat(this.times);
  }
}
