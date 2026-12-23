import { test } from "node:test";
import assert from "node:assert/strict";
import { isAuthorized, safeEqual } from "../src/auth.ts";

test("lets in the right passcode", () => {
  assert.equal(isAuthorized("open-sesame", "open-sesame"), true);
});

test("refuses a wrong passcode", () => {
  assert.equal(isAuthorized("open-sesamE", "open-sesame"), false);
  assert.equal(isAuthorized("open", "open-sesame"), false);
  assert.equal(isAuthorized("open-sesame-and-more", "open-sesame"), false);
});

test("refuses when no passcode is supplied", () => {
  assert.equal(isAuthorized(null, "open-sesame"), false);
  assert.equal(isAuthorized("", "open-sesame"), false);
});

test("fails closed when the server has no passcode configured", () => {
  assert.equal(isAuthorized("anything", undefined), false);
  assert.equal(isAuthorized("anything", ""), false);
  assert.equal(isAuthorized("", ""), false);
  assert.equal(isAuthorized(null, undefined), false);
});

test("safeEqual handles different lengths and unicode", () => {
  assert.equal(safeEqual("a", "ab"), false);
  assert.equal(safeEqual("café", "café"), true);
  assert.equal(safeEqual("café", "cafe"), false);
});
