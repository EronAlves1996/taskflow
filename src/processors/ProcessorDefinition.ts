const METADATA_KEY = "processor:definition";

export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata(METADATA_KEY, name, constructor);
  };
}
