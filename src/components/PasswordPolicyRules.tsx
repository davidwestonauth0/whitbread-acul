import React from "react";
import type {
  PasswordComplexityPolicy,
  PasswordComplexityRule,
  PasswordPolicy,
  PasswordValidationResult,
} from "@auth0/auth0-acul-js/signup-password";

export type { PasswordValidationResult };

type Props = {
  policy: PasswordPolicy | null;
  complexityPolicy: PasswordComplexityPolicy | null;
  validation: PasswordValidationResult | null;
};

const CHARACTER_TYPE_LABELS: Record<string, string> = {
  uppercase: "Uppercase letters (A-Z)",
  lowercase: "Lowercase letters (a-z)",
  number: "Numbers (0-9)",
  special: "Special characters (!@#...)",
};

function buildFallbackRules(cp: PasswordComplexityPolicy): PasswordComplexityRule[] {
  const rules: PasswordComplexityRule[] = [];

  rules.push({
    code: "length",
    label: `At least ${cp.min_length} characters`,
    status: "error",
    isValid: false,
  });

  if (cp.character_types.length > 0) {
    const items = cp.character_types.map((t) => ({
      code: `contains-${t}`,
      label: CHARACTER_TYPE_LABELS[t] ?? t,
      status: "error" as const,
      isValid: false,
    }));

    if (cp.character_type_rule === "all") {
      rules.push(...items);
    } else {
      rules.push({
        code: "contains-at-least",
        label: "Contains required character types",
        status: "error",
        isValid: false,
        items,
      });
    }
  }

  if (cp.identical_characters === "block") {
    rules.push({
      code: "no-identical",
      label: "No more than 2 identical characters in a row",
      status: "error",
      isValid: false,
    });
  }

  if (cp.sequential_characters === "block") {
    rules.push({
      code: "no-sequential",
      label: "No more than 2 sequential characters",
      status: "error",
      isValid: false,
    });
  }

  return rules;
}

type RuleItemProps = {
  rule: PasswordComplexityRule;
  active: boolean;
};

const RuleItem: React.FC<RuleItemProps> = ({ rule, active }) => {
  const icon = active ? (rule.isValid ? "✓" : "✗") : "•";
  const color = !active ? "text-gray-400" : rule.isValid ? "text-green-600" : "text-red-600";

  return (
    <li className={`text-xs ${color}`}>
      <span className="flex items-start gap-1.5">
        <span className="mt-px shrink-0 font-mono leading-4">{icon}</span>
        <span>{rule.label}</span>
      </span>
      {rule.items && rule.items.length > 0 && (
        <ul className="mt-1 ml-4 space-y-1">
          {rule.items.map((child) => (
            <RuleItem key={child.code} rule={child} active={active} />
          ))}
        </ul>
      )}
    </li>
  );
};

export const PasswordPolicyRules: React.FC<Props> = ({
  policy,
  complexityPolicy,
  validation,
}) => {
  const active = validation !== null;

  const rules: PasswordComplexityRule[] = active
    ? validation.results
    : (policy?.passwordSecurityInfo ?? (complexityPolicy ? buildFallbackRules(complexityPolicy) : []));

  if (rules.length === 0) return null;

  return (
    <ul className="mt-2 mb-4 space-y-1">
      {rules.map((rule) => (
        <RuleItem key={rule.code} rule={rule} active={active} />
      ))}
    </ul>
  );
};
