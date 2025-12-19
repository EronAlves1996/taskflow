export interface Processor<T = string> {
  process: (text: string) => T;
}
