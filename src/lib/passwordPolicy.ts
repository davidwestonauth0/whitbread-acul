import type {
  PasswordComplexityPolicy,
  PasswordComplexityRule,
  PasswordPolicy,
  PasswordValidationResult,
} from "@auth0/auth0-acul-js/signup-password";

/**
 * The SDK's own `validatePassword()` picks a validator based on whether
 * `passwordComplexityPolicy` is present, and that path drops the whole
 * "contains at least N of the following" group whenever
 * `character_type_rule` isn't literally `"all"` (e.g. `"three_of_four"`) —
 * so the live list loses items the static pre-typing list showed.
 * This evaluates the same `passwordSecurityInfo` tree the static list
 * renders from, so the checklist never changes shape once typing starts.
 */

const CHARACTER_TYPE_CHECKS: Record<string, (password: string) => boolean> = {
  "password-policy-lower-case": (password) => /[a-z]/.test(password),
  "password-policy-upper-case": (password) => /[A-Z]/.test(password),
  "password-policy-numbers": (password) => /\d/.test(password),
  "password-policy-special-characters": (password) => /[\W_]/.test(password),
};

function hasRun(password: string, run: number): boolean {
  return new RegExp(`(.)\\1{${run - 1},}`).test(password);
}

function hasSequentialRun(password: string, run: number): boolean {
  const codes = password.split("").map((c) => c.charCodeAt(0));
  let ascending = 1;
  let descending = 1;
  for (let i = 1; i < codes.length; i++) {
    if (codes[i] === codes[i - 1] + 1) {
      ascending += 1;
      descending = 1;
    } else if (codes[i] === codes[i - 1] - 1) {
      descending += 1;
      ascending = 1;
    } else {
      ascending = 1;
      descending = 1;
    }
    if (ascending >= run || descending >= run) return true;
  }
  return false;
}

function requiredCount(label: string, itemCount: number): number {
  const match = /^at least (\d+)/i.exec(label.trim());
  return match ? Math.min(Number(match[1]), itemCount) : itemCount;
}

function evaluateRule(
  rule: PasswordComplexityRule,
  password: string,
  minLength: number,
): PasswordComplexityRule {
  if (rule.items && rule.items.length > 0) {
    const items = rule.items.map((child) => evaluateRule(child, password, minLength));
    const threshold = requiredCount(rule.label, items.length);
    const validCount = items.filter((item) => item.isValid).length;
    const isValid = validCount >= threshold;
    return { ...rule, items, isValid, status: isValid ? "valid" : "error" };
  }

  let isValid: boolean;
  switch (rule.code) {
    case "password-policy-length-at-least":
      isValid = password.length >= (rule.args?.count ?? minLength);
      break;
    case "password-policy-identical-chars":
      isValid = password.length > 0 && !hasRun(password, 3);
      break;
    case "password-policy-sequential-chars":
      isValid = password.length > 0 && !hasSequentialRun(password, 3);
      break;
    default:
      isValid = CHARACTER_TYPE_CHECKS[rule.code]?.(password) ?? true;
  }
  return { ...rule, isValid, status: isValid ? "valid" : "error" };
}

export function evaluatePasswordPolicy(
  password: string,
  policy: PasswordPolicy | null,
  complexityPolicy: PasswordComplexityPolicy | null,
): PasswordValidationResult {
  const minLength = complexityPolicy?.min_length ?? policy?.minLength ?? 8;
  const rules = policy?.passwordSecurityInfo ?? [];

  if (rules.length === 0) {
    const isValid = password.length >= minLength;
    return {
      isValid,
      results: [
        {
          code: "password-policy-length-at-least",
          label: `At least ${minLength} characters`,
          status: isValid ? "valid" : "error",
          isValid,
        },
      ],
    };
  }

  const results = rules.map((rule) => evaluateRule(rule, password, minLength));
  return { isValid: results.every((rule) => rule.isValid), results };
}
