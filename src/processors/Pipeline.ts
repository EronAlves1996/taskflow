import winston from "winston";
import { getLogger } from "../o11y/logger.js";
import { Processor } from "./Processor.js";

type PipelineOptions = {
  enableLogging?: boolean;
  stopOnError?: boolean;
  onError?: (e: unknown) => void;
};

export class Pipeline<T> {
  private pipeline: [...Processor[], Processor<T>];
  private enableLogging: boolean;
  private stopOnError: boolean;
  private onError: (e: unknown) => void;
  private logger: winston.Logger;
  private lastProcessedValueOnError: string | undefined;

  constructor(
    {
      enableLogging = false,
      stopOnError = false,
      onError = (_) => {},
    }: PipelineOptions,
    ...pipeline: [...Processor[], Processor<T>]
  ) {
    if (pipeline.length === 0) {
      throw new Error("it's needed at least one operation in pipeline");
    }

    this.pipeline = pipeline;
    this.enableLogging = enableLogging;
    this.stopOnError = stopOnError;
    this.onError = onError;
    this.logger = getLogger(
      `Pipeline-${Math.random().toString(36).substring(2, 9)}`
    );
  }

  private processWithError<T = string>(a: string, b: Processor<T>, i?: number) {
    try {
      return b.process(a);
    } catch (e) {
      if (this.enableLogging) {
        this.logger.warn(
          `Occurred error on ${
            i ? i + "th" : "last"
          } step of pipeline, invoking ${b.constructor.name}`
        );
      }
      this.lastProcessedValueOnError = a;
      throw e;
    }
  }

  private processIntermediateSteps(text: string) {
    const pip: Array<Processor> = this.pipeline.slice(
        0,
        -1
      ) as Array<Processor>,
      beforeStep = pip.reduce((a, b, i) => {
        if (this.enableLogging) {
          this.logger.info(
            `passing into ${i}th step of pipeline: ${b.constructor.name}`
          );
        }

        if (this.stopOnError) {
          return this.processWithError(a, b, i);
        }

        return b.process(a);
      }, text);

    return beforeStep;
  }

  private processFinalStep(text: string) {
    const final: Processor<T> = this.pipeline.at(-1) as Processor<T>;

    if (this.enableLogging) {
      this.logger.info(
        `passing into last step of pipeline: ${final.constructor.name}`
      );
    }

    if (this.stopOnError) {
      return this.processWithError(text, final);
    }

    return final.process(text);
  }

  run(text: string): T | string | undefined {
    try {
      const intermediateValue = this.processIntermediateSteps(text);
      return this.processFinalStep(intermediateValue);
    } catch (e) {
      this.onError(e);
      return this.lastProcessedValueOnError;
    }
  }
}
