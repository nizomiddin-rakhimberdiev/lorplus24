/** Uzbekistan phone helpers. Mask: +998 (XX) XXX-XX-XX */

const VALID = /^998(20|33|50|55|6[1-9]|7[0-9]|88|9[0-9])\d{7}$/;

/** Keep the 9 national digits the user typed (drops +998 / 998 / 8 prefixes). */
export function nationalDigits(input: string): string {
  let d = input.replace(/\D/g, "");
  if (d.startsWith("998")) d = d.slice(3);
  return d.slice(0, 9);
}

export function formatPhoneMask(input: string): string {
  const d = nationalDigits(input);
  if (!d) return "";
  let out = "+998 (" + d.slice(0, 2);
  if (d.length >= 2) out += ")";
  if (d.length > 2) out += " " + d.slice(2, 5);
  if (d.length > 5) out += "-" + d.slice(5, 7);
  if (d.length > 7) out += "-" + d.slice(7, 9);
  return out;
}

/** "998901234567" or "" */
export function normalizePhone(input: string): string {
  const d = input.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("998")) return d;
  if (d.length === 9) return `998${d}`;
  return "";
}

export function isValidUzPhone(input: string): boolean {
  return VALID.test(normalizePhone(input));
}

/** "+998 90 123-45-67" */
export function prettyPhone(input: string): string {
  const n = normalizePhone(input);
  if (!n) return input;
  return `+998 ${n.slice(3, 5)} ${n.slice(5, 8)}-${n.slice(8, 10)}-${n.slice(10, 12)}`;
}
