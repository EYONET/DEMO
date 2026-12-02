import assert from "node:assert/strict";
import { test } from "node:test";
import {
  inquirySchema,
  moveCleaningInquiryDetailsSchema,
} from "../src/lib/inquiry-validation.ts";

const validInquiry = {
  customer_name: "Jordan Example",
  email: "jordan@example.invalid",
  phone: "",
  city: "",
  postal_code: "80014",
  property_type: "",
  size_or_room_count: "",
  move_cleaning_type: "",
  service_id: "",
  message: "",
};

test("accepts a valid inquiry and normalizes name and email", () => {
  const result = inquirySchema.safeParse({
    ...validInquiry,
    customer_name: "  Jordan Example  ",
    email: "  JORDAN@example.invalid  ",
  });

  assert.equal(result.success, true);
  if (!result.success) return;
  assert.equal(result.data.customer_name, "Jordan Example");
  assert.equal(result.data.email, "jordan@example.invalid");
});

test("rejects blank names, malformed email, and invalid service identifiers", () => {
  for (const invalid of [
    { customer_name: "   " },
    { email: "not-an-email" },
    { service_id: "not-a-uuid" },
  ]) {
    assert.equal(
      inquirySchema.safeParse({ ...validInquiry, ...invalid }).success,
      false,
    );
  }
});

test("requires a five-digit or ZIP+4 code for every inquiry", () => {
  for (const postal_code of ["", "8001", "800140", "ABCDE", "80014-123"]) {
    assert.equal(
      inquirySchema.safeParse({ ...validInquiry, postal_code }).success,
      false,
    );
  }

  assert.equal(
    inquirySchema.safeParse({
      ...validInquiry,
      postal_code: "80014-1234",
    }).success,
    true,
  );
});

test("rejects values beyond the approved form field limits", () => {
  for (const invalid of [
    { customer_name: "a".repeat(161) },
    { email: `${"a".repeat(310)}@example.invalid` },
    { phone: "1".repeat(41) },
    { city: "c".repeat(121) },
    { property_type: "p".repeat(81) },
    { size_or_room_count: "s".repeat(81) },
    { message: "m".repeat(4001) },
  ]) {
    assert.equal(
      inquirySchema.safeParse({ ...validInquiry, ...invalid }).success,
      false,
    );
  }
});

test("accepts empty optional fields and a UUID service identifier", () => {
  const result = inquirySchema.safeParse({
    ...validInquiry,
    service_id: "123e4567-e89b-42d3-a456-426614174000",
  });

  assert.equal(result.success, true);
});

test("validates move cleaning type and request details", () => {
  const validDetails = {
    property_type: "apartment",
    size_or_room_count: "1250",
    move_cleaning_type: "move_out",
  };

  assert.equal(moveCleaningInquiryDetailsSchema.safeParse(validDetails).success, true);
  assert.equal(
    moveCleaningInquiryDetailsSchema.safeParse({
      ...validDetails,
      move_cleaning_type: "",
    }).success,
    false,
  );
});

test("allows move requests without optional property type or square footage", () => {
  assert.equal(
    moveCleaningInquiryDetailsSchema.safeParse({
      property_type: "",
      size_or_room_count: "",
      move_cleaning_type: "both",
    }).success,
    true,
  );
});
