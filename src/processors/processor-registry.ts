import { getLogger } from "../o11y/logger.ts";
import { Processor } from "./Processor.ts";

const METADATA_KEY = "processor:definition";
const logger = getLogger("ProcessorRegistry");

export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata(METADATA_KEY, name, constructor);
  };
}

type ProcessorConstructor = new (...args: any[]) => Processor<unknown>;
export class ProcessorRegistry {
  private static registry: Map<string, ProcessorConstructor> = new Map();

  static register(processor: unknown) {
    if (typeof processor !== "function") {
      return;
    }

    if (!(processor.prototype instanceof Processor)) {
      return;
    }

    const metadata = Reflect.getMetadata(METADATA_KEY, processor as {});
    if (!metadata) {
      return;
    }

    if (typeof metadata !== "string") {
      return;
    }

    logger.info(`registering processor: ${metadata}`);
    this.registry.set(metadata, processor as ProcessorConstructor);
  }

  static resolve(name: string) {
    return this.registry.get(name);
  }

  static getAll() {
    return this.registry.keys();
  }

  private constructor() {
    throw new Error("invalid attempt to instatiate class at runtime");
  }
}
