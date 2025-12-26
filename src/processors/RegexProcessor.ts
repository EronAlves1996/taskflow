import { Processor } from "./Processor.js";
import { ProcessorDefinition } from "./ProcessorRegistry.js";

@ProcessorDefinition("regex")
export class RegexProcessor extends Processor<string[]> {
  private rg!: RegExp;

  constructor(regex: string | RegExp, flags?: string) {
    super();
    this.rg = new RegExp(regex, flags);
  }

  process(text: string) {
    this.rg.lastIndex = 0;

    if (!text) {
      return [];
    }

    const results = [];

    let execed: RegExpExecArray | null;
    while ((execed = this.rg.exec(text)) != null) {
      results.push(execed[0]);
    }

    return results;
  }
}
