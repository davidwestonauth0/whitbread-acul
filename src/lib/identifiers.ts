export type IdentifierType = "email" | "phone" | "username";

export type IdentifierFieldMeta = {
  textKey: string;
  fallbackLabel: string;
  inputType: "email" | "tel" | "text";
  autoComplete: string;
};

const IDENTIFIER_FIELD_META: Record<IdentifierType, IdentifierFieldMeta> = {
  email: { textKey: "emailPlaceholder", fallbackLabel: "Email", inputType: "email", autoComplete: "email" },
  phone: { textKey: "phonePlaceholder", fallbackLabel: "Phone number", inputType: "tel", autoComplete: "tel" },
  username: { textKey: "usernamePlaceholder", fallbackLabel: "Username", inputType: "text", autoComplete: "username" },
};

export function getIdentifierFieldMeta(type: IdentifierType): IdentifierFieldMeta {
  return IDENTIFIER_FIELD_META[type];
}

export function dedupeIdentifiers(types: IdentifierType[]): IdentifierType[] {
  const seen = new Set<IdentifierType>();
  const result: IdentifierType[] = [];
  for (const t of types) {
    if (seen.has(t)) continue;
    seen.add(t);
    result.push(t);
  }
  return result;
}

export function getDefaultIdentifierType(
  allowed: IdentifierType[],
  activeIdentifierType?: IdentifierType
): IdentifierType {
  if (activeIdentifierType && allowed.includes(activeIdentifierType)) return activeIdentifierType;
  return allowed[0] ?? "email";
}

// Matches `AvailableCountryCode` in
// @auth0/auth0-acul-js/dist/types/interfaces/models/country-codes.d.ts
// (code is ISO 3166-1 alpha-2, dialCode includes the leading "+").
export type CountryCodeOption = { code: string; label: string; dialCode: string };

export function getCountryCodeOptions(manager: {
  countryCodes?: { available?: CountryCodeOption[] | null };
}): CountryCodeOption[] | null {
  return manager.countryCodes?.available ?? null;
}

export function getRecommendedCountryCode(manager: {
  countryCodes?: { recommended?: string | null };
}): string | null {
  return manager.countryCodes?.recommended ?? null;
}
