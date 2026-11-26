import assert from "node:assert/strict";
import { contactSchema } from "./validations.ts";

// Valid payload test
const valid = contactSchema.safeParse({
  name: "Adrian Wijaya",
  phone: "081234567890",
  message: "Saya tertarik dengan Porsche GT3 RS 2024.",
});
assert.strictEqual(valid.success, true);

// Invalid phone test
const invalidPhone = contactSchema.safeParse({
  name: "Adrian",
  phone: "abc",
  message: "Halo showroom",
});
assert.strictEqual(invalidPhone.success, false);

// Short message test
const shortMsg = contactSchema.safeParse({
  name: "Adrian",
  phone: "081234567890",
  message: "Hi",
});
assert.strictEqual(shortMsg.success, false);

console.log("Contact validation tests passed successfully");
