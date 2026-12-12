import { describe, expect, it } from "vitest";
import { formatDate } from "./date-format";

describe("formatDate", () => {
  it("returns a stable French date for an ISO date", () => {
    expect(formatDate("2026-12-12")).toBe("12 décembre 2026");
  });
});
