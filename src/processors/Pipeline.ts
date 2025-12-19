import { Processor } from "./Processor";

export class Pipeline<T> {
  private pipeline: Processor[];
  private finalStep: Processor<T>;

  constructor(...pipeline: Processor<any>[]) {
    if (pipeline.length === 0) {
      throw new Error("it's needed at least one operation in pipeline");
    }

    if (pipeline.length === 1) {
      this.pipeline = [];
      this.finalStep = pipeline[0]!;
      return;
    }

    this.pipeline = pipeline.slice(0, pipeline.length - 1);
    const p = pipeline[pipeline.length - 1];
    this.finalStep = p!;
  }

  run(text: string) {
    return [...this.pipeline, this.finalStep].reduce((a, b) => {
      const processed = b.process(a);
      if (typeof processed === "string") {
        return processed as any;
      }
      return processed;
    }, text);
  }
}
