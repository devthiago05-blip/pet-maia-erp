import { describe, expect, it } from "vitest";

import { getCurrentLocalDateTime } from "@/lib/local-date-time";

describe("local appointment date and time", () => {
  it("formats the device date and time for appointment inputs", () => {
    const localDate = new Date(2026, 10, 23, 9, 5, 42);

    expect(getCurrentLocalDateTime(localDate)).toEqual({
      date: "2026-11-23",
      time: "09:05",
    });
  });
});
