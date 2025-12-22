import { describe, it, expect, test, vi } from "vitest";

describe("Block Binding and Temporal Dead Zone", () => {
  it("demonstrates Temporal Dead Zone error", () => {
    expect(() => {
      console.log(value);
      const value = "hello";
    }).toThrow(ReferenceError);
  });

  it("shows var hoisting behavior", () => {
    const spy = vi.spyOn(console, "log");
    console.log(hoistedVar);

    expect(spy).toBeCalledWith(undefined);

    var hoistedVar = "hoisted";
    expect(hoistedVar).toBe("hoisted");
  });

  test("shows block scoping with const in loops", () => {
    const inputs = ["a", "b", "c"];
    const processed: string[] = [];

    for (const char of inputs) {
      processed.push(char.toUpperCase());
    }

    expect(processed).toEqual(["A", "B", "C"]);
  });

  test("demonstrates TDZ in conditional blocks", () => {
    let result;

    if (true) {
      const blockScoped = "inner value";
      result = blockScoped;
    }

    expect(result).toBe("inner value");
  });
});
