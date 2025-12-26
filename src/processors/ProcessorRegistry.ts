import { Processor } from "./Processor";

const METADATA_KEY = "processor:definition";

export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata(METADATA_KEY, name, constructor);
  };
}

export class ProcessorRegistry {
  private static registry: Map<string, Processor<unknown>>;

  static register(processor: Processor<unknown>) {
    const metadata = Reflect.getMetadata(METADATA_KEY, processor);
    if (!metadata) {
      return;
    }

    if (typeof metadata !== "string") {
      return;
    }

    this.registry.set(metadata, processor);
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
