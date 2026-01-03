import { describe, expect, it } from "vitest";
import { RegexProcessor } from "./RegexProcessor";

describe("testing regex processor", () => {
  it("should match a regex and return an array", () => {
    const rp = new RegexProcessor({ regex: /\d/g });

    expect(rp.process("1251251")).toStrictEqual([
      "1",
      "2",
      "5",
      "1",
      "2",
      "5",
      "1",
    ]);
  });

  it("should match a regex passing a flag as second arg", () => {
    const rp = new RegexProcessor({ regex: /\d/, flags: "g" });

    expect(rp.process("1251251")).toStrictEqual([
      "1",
      "2",
      "5",
      "1",
      "2",
      "5",
      "1",
    ]);
  });

  it("should throw error when passing invalid flag", () => {
    const flags = "o";
    expect(() => new RegexProcessor({ regex: /\d/, flags })).toThrowError(
      `Invalid flags supplied to RegExp constructor '${flags}'`
    );
  });

  it("should throw error when passing mixed validity flags", () => {
    const flags = "io";
    expect(() => new RegexProcessor({ regex: /\d/, flags })).toThrowError(
      `Invalid flags supplied to RegExp constructor '${flags}'`
    );
  });

  it("should throw error when passing duplicated flag", () => {
    const flags = "ii";
    expect(() => new RegexProcessor({ regex: /\d/, flags })).toThrowError(
      `Invalid flags supplied to RegExp constructor '${flags}'`
    );
  });

  it("should use sticky pattern", () => {
    const rp = new RegexProcessor({ regex: /\d/, flags: "y" });

    expect(rp.process("1251251")).toStrictEqual([
      "1",
      "2",
      "5",
      "1",
      "2",
      "5",
      "1",
    ]);
  });

  it("should match and stop empty string correctly", () => {
    const rp = new RegexProcessor({ regex: /\d/y });

    expect(rp.process("")).toStrictEqual([]);
  });

  it("should use sticky pattern correctly", () => {
    const rp = new RegexProcessor({ regex: /\d/, flags: "y" });
    expect(rp.process("1sssssssss25")).toStrictEqual(["1"]);
  });
});
