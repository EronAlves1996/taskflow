import { expect, test } from "vitest";
import { Processor } from "./Processor";

test("should throw error when trying to instatiate processor directly", () => {
  /* @ts-expect-error */
  expect(() => new Processor()).toThrow();
});
