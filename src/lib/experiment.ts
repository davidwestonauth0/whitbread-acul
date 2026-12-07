export const SIGNUP_PASSWORD_EXPERIMENT = {
  featureFlagId: "seg_oec8RebaHxukQsinojiiEw",
  experimentId: "exp_1RkuMBnKEKrpPCZL4zHcLV",
  variants: {
    optimised: "var_juGkML4LeidF4e47jchP3o",
    control: "var_uokzEtWXaZHBJKRSbcFpFv",
  },
} as const;

export type VariantMeta = {
  name: string;
  description: string;
};

export const EXPERIMENT_VARIANTS: Record<string, VariantMeta> = {
  [SIGNUP_PASSWORD_EXPERIMENT.variants.optimised]: {
    name: "optimised",
    description: "Skips password input and shows a single Continue button.",
  },
  [SIGNUP_PASSWORD_EXPERIMENT.variants.control]: {
    name: "control",
    description: "Standard signup flow with password input and policy rules.",
  },
};

export function getVariantMeta(variationId?: string): VariantMeta | undefined {
  if (!variationId) return undefined;
  return EXPERIMENT_VARIANTS[variationId];
}

export type ExperimentContext = {
  experiment_id: string;
  variation_id: string;
  config: Record<string, { value: unknown }>;
  is_control: boolean;
};

export function getExperiment(manager?: any): ExperimentContext | undefined {
  // Read window.universal_login_context.experiment without redeclaring Window
  // (avoids colliding with LanguageSwitcher.tsx's global Window declaration).
  if (typeof window !== "undefined") {
    const raw = (
      window as unknown as {
        universal_login_context?: { experiment?: Partial<ExperimentContext> };
      }
    ).universal_login_context?.experiment;

    if (raw?.experiment_id && raw?.variation_id) {
      return {
        experiment_id: raw.experiment_id,
        variation_id: raw.variation_id,
        config: raw.config ?? {},
        is_control: Boolean(raw.is_control),
      };
    }
  }

  // Fallback to @auth0/auth0-acul-js manager.experiment (camelCase) if present.
  const sdkExp = manager?.experiment;
  if (sdkExp?.experimentId && sdkExp?.variationId) {
    return {
      experiment_id: sdkExp.experimentId,
      variation_id: sdkExp.variationId,
      config: sdkExp.config ?? {},
      is_control: Boolean(sdkExp.isControl),
    };
  }

  return undefined;
}

export function isVariationActive(
  experimentId: string,
  variationId: string,
  manager?: any,
): boolean {
  const exp = getExperiment(manager);
  return exp?.experiment_id === experimentId && exp?.variation_id === variationId;
}

export function getExperimentConfigValue<T>(
  paramName: string,
  fallback: T,
  manager?: any,
): T {
  const value = getExperiment(manager)?.config?.[paramName]?.value;
  return value === undefined ? fallback : (value as T);
}
