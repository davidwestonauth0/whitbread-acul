export type ExperimentContext = {
  experiment_id: string;
  variation_id: string;
  config: Record<string, { value: unknown }>;
  is_control: boolean;
};

type WindowWithExperimentContext = Window & {
  universal_login_context?: {
    experiment?: ExperimentContext | null;
  };
};

/**
 * Returns the active Experiment Center context assigned to the current screen,
 * or undefined if no experiment is running or the screen hasn't opted into
 * "experiment" in context_configuration.
 */
export function getExperiment(): ExperimentContext | undefined {
  if (typeof window === "undefined") return undefined;
  const exp = (window as WindowWithExperimentContext).universal_login_context?.experiment;
  return exp ?? undefined;
}

/**
 * Retrieves a typed parameter value from the active experiment configuration,
 * returning the provided fallback if the experiment or parameter is missing.
 */
export function getExperimentConfigValue<T>(paramName: string, fallback: T): T {
  const value = getExperiment()?.config?.[paramName]?.value;
  return value === undefined ? fallback : (value as T);
}
