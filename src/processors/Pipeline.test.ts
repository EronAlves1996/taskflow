import { describe, expect, it } from "vitest";
import { Pipeline } from "./Pipeline.ts";
import { RepeatProcessor } from "./RepeatProcessor.ts";
import { UppercaseProcessor } from "./UppercaseProcessor.ts";

describe("test pipeline fluent interface", () => {
  it("should work with fluent interface", () => {
    expect(
      new Pipeline({})
        .add(new RepeatProcessor({ times: 5 }))
        .add(new UppercaseProcessor())
        .run("abc")
    ).toBe("ABCABCABCABCABC");
  });
});
