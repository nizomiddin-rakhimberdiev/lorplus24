import { describe, expect, it } from "vitest";
import { leadFieldsSchema, leadRequestSchema } from "@/lib/lead/schema";
import { formatPhoneMask, isValidUzPhone, normalizePhone } from "@/lib/lead/phone";

const valid = {
  name: "Иван",
  phone: "+998 (90) 123-45-67",
  branch: "mirabad",
  topic: "",
  when: "today",
  forChild: false,
  comment: "",
  consent: true,
};

describe("phone helpers", () => {
  it("masks progressively", () => {
    expect(formatPhoneMask("9")).toBe("+998 (9");
    expect(formatPhoneMask("90")).toBe("+998 (90)");
    expect(formatPhoneMask("901234567")).toBe("+998 (90) 123-45-67");
    expect(formatPhoneMask("+998901234567")).toBe("+998 (90) 123-45-67");
    expect(formatPhoneMask("")).toBe("");
  });
  it("validates Uzbek numbers only", () => {
    expect(isValidUzPhone("+998 (71) 235-38-04")).toBe(true);
    expect(isValidUzPhone("+998 (95) 909-10-03")).toBe(true);
    expect(isValidUzPhone("+998 (90) 123-45")).toBe(false);
    expect(isValidUzPhone("+998 (10) 123-45-67")).toBe(false);
    expect(isValidUzPhone("+7 (900) 123-45-67")).toBe(false);
    expect(normalizePhone("90 123 45 67")).toBe("998901234567");
  });
});

describe("lead schema", () => {
  it("accepts a valid form", () => {
    expect(leadFieldsSchema.safeParse(valid).success).toBe(true);
  });
  it("returns i18n error keys", () => {
    const r = leadFieldsSchema.safeParse({ ...valid, name: "A", phone: "123", branch: "", consent: false });
    expect(r.success).toBe(false);
    const msgs = Object.fromEntries(r.error!.issues.map((i) => [i.path[0], i.message]));
    expect(msgs).toEqual({
      name: "name_short",
      phone: "phone_invalid",
      branch: "branch_required",
      consent: "consent_required",
    });
  });
  it("limits comment to 300 chars", () => {
    const r = leadFieldsSchema.safeParse({ ...valid, comment: "x".repeat(301) });
    expect(r.success).toBe(false);
    expect(r.error!.issues[0].message).toBe("comment_long");
  });
  it("server schema requires meta fields", () => {
    expect(leadRequestSchema.safeParse(valid).success).toBe(false);
    expect(
      leadRequestSchema.safeParse({ ...valid, elapsedMs: 5000, page: "/", locale: "uz", website: "" }).success,
    ).toBe(true);
  });
});
