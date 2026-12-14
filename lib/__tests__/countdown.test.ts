import { describe, it, expect } from "vitest";
import { calculateTimeRemaining, formatCountdownUnit } from "../countdown";

describe("Countdown Logic", () => {
  const targetDate = "2027-06-19T09:00:00+01:00";
  const targetTimestamp = new Date(targetDate).getTime();

  it("calculates positive remaining time accurately", () => {
    const msBefore = (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    const current = targetTimestamp - msBefore;

    const result = calculateTimeRemaining(targetDate, current);
    expect(result.isOver).toBe(false);
    expect(result.days).toBe(2);
    expect(result.hours).toBe(3);
    expect(result.minutes).toBe(4);
    expect(result.seconds).toBe(5);
  });

  it("never returns negative values or garbage when event date has arrived", () => {
    const result = calculateTimeRemaining(targetDate, targetTimestamp);
    expect(result.isOver).toBe(true);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
    expect(result.statusText).toContain("The event has begun");
  });

  it("never returns negative numbers if current time is past event date", () => {
    const pastCurrent = targetTimestamp + 10000000;
    const result = calculateTimeRemaining(targetDate, pastCurrent);
    expect(result.isOver).toBe(true);
    expect(result.days).toBe(0);
    expect(result.hours).toBe(0);
    expect(result.minutes).toBe(0);
    expect(result.seconds).toBe(0);
  });

  it("shows 'Date to be announced' when date is unset or invalid", () => {
    const unsetResult = calculateTimeRemaining("");
    expect(unsetResult.isOver).toBe(true);
    expect(unsetResult.statusText).toBe("Date to be announced");

    const invalidResult = calculateTimeRemaining("INVALID-DATE-STRING");
    expect(invalidResult.isOver).toBe(true);
    expect(invalidResult.statusText).toBe("Date to be announced");
  });

  it("formats two-digit numbers cleanly without 000 or negative numbers", () => {
    expect(formatCountdownUnit(5)).toBe("05");
    expect(formatCountdownUnit(12)).toBe("12");
    expect(formatCountdownUnit(0)).toBe("00");
    expect(formatCountdownUnit(-10)).toBe("00");
  });
});
