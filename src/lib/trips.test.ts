import { describe, expect, it } from "vitest";
import { getTrip, parseLocalDate, todayLocalISO } from "./trips";

describe("proposed trip rates", () => {
  it("fishing half day is $325 for about 4 hours", () => {
    expect(getTrip("fishing-half")).toMatchObject({ price: 325, hours: 4 });
  });
  it("fishing full day is $475 for about 7 hours", () => {
    expect(getTrip("fishing-full")).toMatchObject({ price: 475, hours: 7 });
  });
  it("small game half day is $300", () => {
    expect(getTrip("hunting-half")?.price).toBe(300);
  });
  it("small game full day is $450", () => {
    expect(getTrip("hunting-full")?.price).toBe(450);
  });
  it("weekend is $825 for about 14 hours", () => {
    expect(getTrip("weekend")).toMatchObject({ price: 825, hours: 14 });
  });
  it("unknown query value preselects nothing", () => {
    expect(getTrip("boat")).toBeUndefined();
  });
});

describe("local dates", () => {
  it("parses a date without shifting the day", () => {
    expect(parseLocalDate("2027-03-01")?.getDate()).toBe(1);
  });
  it("today uses local calendar date", () => {
    expect(todayLocalISO(new Date(2027, 0, 5, 23, 30))).toBe("2027-01-05");
  });
});

import { buildOutline } from "./trips";
describe("outline exclusions", () => {
  const base = { party: "2", date: "", experience: "New to it", walking: "Easy-going", note: "" } as const;
  it("day trips exclude gear, meals and transport", () => {
    const o = buildOutline({ ...base, trip: "fishing-half" });
    expect(o).toContain("gear, meals and guest transport");
    expect(o).not.toContain("Lodging");
  });
  it("weekend also excludes lodging, camping and overnight supervision", () => {
    expect(buildOutline({ ...base, trip: "weekend" })).toContain("Lodging, camping and overnight supervision");
  });
});

