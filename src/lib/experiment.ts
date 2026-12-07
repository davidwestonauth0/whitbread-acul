export const SIGNUP_PASSWORD_EXPERIMENT = {
  featureFlagId: "seg_oec8RebaHxukQsinojiiEw",
  experimentId: "exp_1RkuMBnKEKrpPCZL4zHcLV",
  variants: {
    optimised: "var_juGkML4LeidF4e47jchP3o",
    control: "var_uokzEtWXaZHBJKRSbcFpFv",
  },
} as const;

export type ExperimentContext = {
  experiment_id: string;
  variation_id: string;
  config?: Record<string, { value: unknown }>;
  is_control?: boolean;
};

declare global {
  interface Window {
    universal_login_context?: {
      experiment?: ExperimentContext;
      [key: string]: unknown;
    };
  }
}

export function getExperiment(manager?: any): ExperimentContext | undefined {
  // Prefer raw universal_login_context.experiment (snake_case), fall back to
  // @auth0/auth0-acul-js manager.experiment (camelCase) if present.
  if (typeof window !== "undefined" && window.universal_login_context?.experiment) {
    return window.universal_login_context.experiment;
  }
  const sdkExp = manager?.experiment;
  if (sdkExp?.experimentId && sdkExp?.variationId) {
    return {
      experiment_id: sdkExp.experimentId,
      variation_id: sdkExp.variationId,
      config: sdkExp.config,
      is_control: sdkExp.isControl,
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
