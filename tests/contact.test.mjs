import test from "node:test";
import assert from "node:assert/strict";
import { validate, studio } from "../src/contactData.ts";
const valid = {
  name: "Deniz Kaya",
  email: "deniz@example.com",
  topic: "Mimari proje",
  message: "Yeni proje hakkında bilgi almak istiyorum.",
};
test("valid form", () => assert.deepEqual(validate(valid), {}));
test("empty fields", () =>
  assert.equal(
    Object.keys(validate({ name: " ", email: " ", topic: "", message: " " }))
      .length,
    4,
  ));
test("invalid email", () =>
  assert.ok(validate({ ...valid, email: "name@" }).email));
test("short message", () =>
  assert.ok(validate({ ...valid, message: "  merhaba  " }).message));
test("profile anchors", () =>
  assert.equal(new Set(studio.profiles.map((p) => p.slug)).size, 3));
