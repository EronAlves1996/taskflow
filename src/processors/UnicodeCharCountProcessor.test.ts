import { describe, expect, it } from "vitest";
import { UnicodeCharCountProcessor } from "./UnicodeCharCountProcessor";

describe("verify count unicode codepoints", () => {
  const procesor = new UnicodeCharCountProcessor();

  it("should count emojis correctly", () => {
    expect("😀".length).toBe(2);
    expect(procesor.process("😀")).toBe(1);
  });
});
