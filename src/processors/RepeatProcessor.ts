import { Processor } from "./Processor";

export class RepeatProcessor implements Processor<string> {
  private times: number;
  constructor(times: number) {
    if (times <= 0) {
      throw new Error(`Repeat count must be positive (received: ${times})`);
    }
    this.times = times;
  }

  process(text: string) {
    return text.repeat(this.times);
  }
}
