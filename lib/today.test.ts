import { test } from "node:test";
import assert from "node:assert/strict";
import { istDate, menuStatus, formatMenuDate, istMinutes, serviceAt } from "./today.ts";

test("IST day boundary", () => {
  // 18:29 UTC = 23:59 IST same day; 18:30 UTC = 00:00 IST next day
  assert.equal(istDate(new Date("2026-10-01T18:29:00Z")), "2026-10-01");
  assert.equal(istDate(new Date("2026-10-01T18:30:00Z")), "2026-10-02");
});

test("fresh vs stale", () => {
  const now = new Date("2026-10-01T06:00:00Z");
  assert.equal(menuStatus("2026-10-01", now).kind, "today");
  assert.equal(menuStatus("2026-09-30", now).kind, "stale");
});

test("malformed dates are invalid", () => {
  assert.equal(menuStatus("01-10-2026").kind, "invalid");
  assert.equal(menuStatus("2026-02-31").kind, "invalid");
  assert.equal(formatMenuDate(""), null);
});

test("label", () => {
  assert.match(formatMenuDate("2026-10-01")!, /Thu.*1.*Oct/);
});

test("service now, in IST", () => {
  const hours = [
    { label: "Lunch", opens: "11:00", closes: "15:00" },
    { label: "Dinner", opens: "19:00", closes: "22:00" },
  ];
  assert.equal(istMinutes(new Date("2026-10-01T06:30:00Z")), 12 * 60); // 12:00 IST
  assert.deepEqual(serviceAt(10 * 60, hours), { live: false, text: "Lunch from 11am today" });
  assert.deepEqual(serviceAt(11 * 60, hours), { live: true, text: "Lunch is being served now, until 3pm" });
  assert.deepEqual(serviceAt(15 * 60, hours), { live: false, text: "Dinner from 7pm today" });
  assert.deepEqual(serviceAt(21 * 60 + 59, hours), { live: true, text: "Dinner is being served now, until 10pm" });
  assert.deepEqual(serviceAt(22 * 60, hours), { live: false, text: "Lunch from 11am tomorrow" });
});
