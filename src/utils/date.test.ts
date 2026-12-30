// Run with: pnpm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateDuration, formatDate, formatDateRange } from "./date.ts";

const utc = (day: string) => `${day}T00:00:00.000Z`;

test("months stay put in any time zone", () => {
  assert.equal(
    formatDateRange(utc("2021-10-01"), utc("2023-12-30")),
    "Oct 2021 - Dec 2023",
  );
});

test("an evening post keeps its Pacific date", () => {
  assert.equal(formatDate(new Date("2026-12-30T04:49:00Z")), "Dec 29, 2026");
});

test("a job without an end date is current", () => {
  assert.equal(formatDateRange(utc("2023-12-04")), "Dec 2023 - Present");
});

test("durations", () => {
  assert.equal(calculateDuration(utc("2021-10-01"), utc("2023-12-30")), "2 yr 2 mo");
  assert.equal(calculateDuration(utc("2020-01-01"), utc("2022-01-01")), "2 yr");
  assert.equal(calculateDuration(utc("2020-01-01"), utc("2020-06-01")), "5 mo");
});
