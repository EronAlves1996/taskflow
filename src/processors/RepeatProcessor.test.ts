import { expect, test } from "vitest";
import { RepeatProcessor } from "./RepeatProcessor";

test("should repeat it 4 times", () => {
  const processor = new RepeatProcessor({ times: 4 });

  expect(processor.process("test")).toBe("testtesttesttest");
});

test("should repeat unicode chars", () => {
  const processor = new RepeatProcessor({ times: 2 });

  expect(processor.process("👪")).toBe("👪👪");
});

test("build processor with zero value", () => {
  const times = 0;
  expect(() => new RepeatProcessor({ times })).toThrowError(
    `Repeat count must be positive (received: ${times})`
  );
});

test("build processor with negative value", () => {
  const times = -5;
  expect(() => new RepeatProcessor({ times })).toThrowError(
    `Repeat count must be positive (received: ${times})`
  );
});

test("repeat empty string", () => {
  expect(new RepeatProcessor({ times: 5 }).process("")).toBe("");
});

test("repeat with decimal value truncates to integer", () => {
  const processor = new RepeatProcessor({ times: 3.2 });
  expect(processor.process("x")).toBe("xxx"); // 3.2 → 3
});
