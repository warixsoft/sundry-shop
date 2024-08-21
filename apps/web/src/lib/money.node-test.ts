import { test } from "node:test";
import assert from "node:assert/strict";
import { formatCents, parseDollarsToCents, signedCents } from "./money";

test("formatCents uses pounds and pence", () => {
  assert.equal(formatCents(0), "£0.00");
  assert.equal(formatCents(1250), "£12.50");
  assert.equal(formatCents(100000), "£1,000.00");
});

test("parseDollarsToCents rejects junk", () => {
  assert.equal(parseDollarsToCents(""), null);
  assert.equal(parseDollarsToCents("nope"), null);
  assert.equal(parseDollarsToCents("-4"), null);
  assert.equal(parseDollarsToCents("12.50"), 1250);
  assert.equal(parseDollarsToCents("£1,200"), 120000);
});

test("signedCents marks direction", () => {
  assert.equal(signedCents(500), "+£5.00");
  assert.equal(signedCents(-500), "−£5.00");
});
