/** Normalises an Indonesian phone number to digits with country code, e.g. 6281234567890. */
export function normalizePhone(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  else if (digits.startsWith("8")) digits = "62" + digits;
  return /^62\d{8,13}$/.test(digits) ? digits : null;
}

export function formatPhone(digits: string): string {
  return `+${digits}`;
}
