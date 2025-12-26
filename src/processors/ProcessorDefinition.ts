export function ProcessorDefinition(name: string): ClassDecorator {
  return function (constructor) {
    Reflect.defineMetadata("processor:definition", name, constructor);
  };
}
