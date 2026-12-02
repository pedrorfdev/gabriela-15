const COUNTRY_CODE = '55';
const MOBILE_LENGTH = 11;

const VALID_AREA_CODES = new Set(
  (
    '11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 ' +
    '41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 ' +
    '71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'
  ).split(' '),
);

function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/** Digits without the country code, so a pasted "+55 55 99999-9999" still works. */
function nationalDigits(value: string): string {
  const digits = onlyDigits(value);
  const hasCountryCode = digits.length > MOBILE_LENGTH && digits.startsWith(COUNTRY_CODE);
  return (hasCountryCode ? digits.slice(2) : digits).slice(0, MOBILE_LENGTH);
}

/** Formats progressively while typing: "(55) 99999-9999". */
export function formatWhatsapp(value: string): string {
  const digits = nationalDigits(value);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/** Brazilian mobile: valid area code, then a 9 and eight more digits. */
export function isValidWhatsapp(value: string): boolean {
  const digits = nationalDigits(value);
  return digits.length === MOBILE_LENGTH && VALID_AREA_CODES.has(digits.slice(0, 2)) && digits[2] === '9';
}

/** What goes to the spreadsheet: digits only, with country code. */
export function toWhatsappDigits(value: string): string {
  return COUNTRY_CODE + nationalDigits(value);
}