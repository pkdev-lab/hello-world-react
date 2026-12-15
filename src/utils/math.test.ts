
import { describe, it, expect } from "vitest";
import { calculateTotal } from "./math";

describe("calculateTotal", () => {
  it("should calculate the total price correctly", () => {
    const result = calculateTotal(100, 3);

    expect(result).toBe(300);
  });

  it("should return zero when quantity is zero", () => {
    const result = calculateTotal(100, 0);

    expect(result).toBe(0);
  });

  it("should calculate fractional prices correctly", () => {
    const result = calculateTotal(10.5, 2);

    expect(result).toBe(21);
  });
});
