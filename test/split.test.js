import { test } from "node:test";
import assert from "node:assert/strict";
import { splitBill } from "../public/split.js";

const sum = (arr) => Math.round(arr.reduce((a, b) => a + b, 0) * 100) / 100;

test("splits evenly when it divides cleanly", () => {
  assert.deepEqual(splitBill(90, 3), [30, 30, 30]);
});

test("leftover sen go to the first people, total stays exact", () => {
  const shares = splitBill(100, 3);
  assert.deepEqual(shares, [33.34, 33.33, 33.33]);
  assert.equal(sum(shares), 100);
});

test("RM200 / 3 adds up exactly (catches rounding-up bugs)", () => {
  const shares = splitBill(200, 3);
  assert.deepEqual(shares, [66.67, 66.67, 66.66]);
  assert.equal(sum(shares), 200);
});

test("9 housemates, RM250.75 electric bill adds up exactly", () => {
  const shares = splitBill(250.75, 9);
  assert.equal(shares.length, 9);
  assert.equal(sum(shares), 250.75);
});

test("one person pays everything", () => {
  assert.deepEqual(splitBill(42.5, 1), [42.5]);
});

test("rejects bad input", () => {
  assert.throws(() => splitBill(0, 3));
  assert.throws(() => splitBill(-10, 3));
  assert.throws(() => splitBill(100, 0));
  assert.throws(() => splitBill(100, 2.5));
  assert.throws(() => splitBill("100", 3));
});
