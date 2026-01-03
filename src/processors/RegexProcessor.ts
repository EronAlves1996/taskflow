import { Processor } from "./Processor.ts";
import { ProcessorDefinition } from "./processor-registry.ts";

@ProcessorDefinition("regex")
export class RegexProcessor extends Processor<string[]> {
  private rg!: RegExp;

  constructor({ regex, flags }: { regex: string | RegExp; flags?: string }) {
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
