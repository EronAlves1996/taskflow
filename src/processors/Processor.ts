export abstract class Processor<T = string> {
  constructor() {
    if (new.target === Processor) {
      throw new Error(
        "Invalid instatiation exception: cannot instantiate abstract class"
      );
    }
  }

  abstract process(text: string): T;
}
