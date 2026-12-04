
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  calculateEMI
} from "../src/utils/calculateEMI.js";

test("Calculate standard monthly EMI", () => {
  const result = calculateEMI(500000, 10, 5);

  assert.equal(Math.round(result.emi), 10624);
});

test("Calculate total repayment", () => {
  const result = calculateEMI(500000, 10, 5);

  assert.equal(
    Math.round(result.totalAmount),
    637411
  );
});

test("Calculate total interest", () => {
  const result = calculateEMI(500000, 10, 5);

  assert.equal(
    Math.round(result.totalInterest),
    137411
  );
});

test("Handle zero interest rate", () => {
  const result = calculateEMI(120000, 0, 1);

  assert.equal(result.emi, 10000);
  assert.equal(result.totalInterest, 0);
});

test("Reject negative loan amount", () => {
  const result = calculateEMI(-500000, 10, 5);

  assert.equal(result.emi, 0);
});

test("Reject zero tenure", () => {
  const result = calculateEMI(500000, 10, 0);

  assert.equal(result.emi, 0);
});

test("Reject negative interest rate", () => {
  const result = calculateEMI(500000, -10, 5);

  assert.equal(result.emi, 0);
});

test("Reject invalid numeric input", () => {
  const result = calculateEMI("abc", 10, 5);

  assert.equal(result.emi, 0);
});
