import { describe, expect, it } from "vitest";
import { formatCurrencyAmount } from "./currency-format";

describe("formatCurrencyAmount", () => {
  it("formats MGA with the local currency suffix", () => {
    expect(formatCurrencyAmount(1250000, "MGA")).toContain("Ar");
  });

  it("uses the ISO currency code for EUR amounts", () => {
    expect(formatCurrencyAmount(1234.5, "EUR")).toContain("EUR");
  });
});
