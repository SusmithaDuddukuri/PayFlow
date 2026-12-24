import { describe, expect, it, vi, afterEach } from "vitest";
import {
  cn,
  formatCurrency,
  formatDate,
  formatTime,
  generateId,
  getInitials,
  formatRelativeDate,
  categoryColors,
} from "./utils";

afterEach(() => {
  vi.useRealTimers();
});

describe("cn", () => {
  it("joins valid classes and ignores falsy values", () => {
    expect(cn("card", false, null, undefined, "active")).toBe("card active");
  });
});

describe("formatCurrency", () => {
  it("formats INR amounts", () => {
    expect(formatCurrency(1500)).toContain("1,500");
    expect(formatCurrency(1500)).toContain("₹");
  });
});

describe("formatDate and formatTime", () => {
  it("formats valid dates", () => {
    expect(formatDate("2026-01-15T10:30:00Z")).toMatch(/15/);
    expect(formatTime("2026-01-15T10:30:00Z")).not.toBe("");
  });

  it("handles invalid dates safely", () => {
    expect(formatDate("invalid-date")).toBe("—");
    expect(formatTime("invalid-date")).toBe("");
  });
});

describe("generateId", () => {
  it("generates non-empty unique IDs", () => {
    const ids = Array.from({ length: 100 }, () => generateId());

    expect(ids.every((id) => id.length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(100);
  });
});

describe("getInitials", () => {
  it("returns up to two uppercase initials", () => {
    expect(getInitials("Susmitha Duddukkuri")).toBe("SD");
    expect(getInitials("PayFlow")).toBe("P");
  });
});

describe("formatRelativeDate", () => {
  it("formats past and future dates relative to now", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-24T12:00:00Z"));

    expect(formatRelativeDate("2026-12-23T12:00:00Z")).toBe("yesterday");
    expect(formatRelativeDate("2026-12-25T12:00:00Z")).toBe("tomorrow");
  });

  it("handles invalid dates", () => {
    expect(formatRelativeDate("invalid-date")).toBe("—");
  });
});

describe("categoryColors", () => {
  it("defines a color for each supported category", () => {
    expect(Object.keys(categoryColors).length).toBeGreaterThan(0);
    expect(categoryColors.Food).toBeTruthy();
    expect(categoryColors.Transfer).toBeTruthy();
  });
});