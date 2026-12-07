import React, { useState } from "react";
import { getExperiment, getVariantMeta } from "../../lib/experiment";

const SHOW_DEBUG_WIDGETS = import.meta.env.VITE_SHOW_DEBUG_WIDGETS !== "false";

export const ExperimentDebugWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const experiment = getExperiment();

  if (!SHOW_DEBUG_WIDGETS || !experiment) return null;

  const variantMeta = getVariantMeta(experiment.variation_id);
  const variantLabel =
    variantMeta?.name ??
    (experiment.is_control ? "control" : experiment.variation_id);

  return (
    <div className="fixed bottom-4 left-4 z-50 font-mono text-xs">
      {open ? (
        <div className="w-72 rounded-lg border border-purple-300 bg-purple-50 p-3 text-purple-950 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold">Experiment (debug)</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-purple-700 hover:text-purple-950"
            >
              ✕
            </button>
          </div>
          <dl className="space-y-1.5">
            <div>
              <dt className="text-purple-700">variant</dt>
              <dd className="break-all font-semibold">{variantLabel}</dd>
            </div>
            {variantMeta?.description && (
              <div>
                <dt className="text-purple-700">description</dt>
                <dd className="break-words">{variantMeta.description}</dd>
              </div>
            )}
            <div>
              <dt className="text-purple-700">experiment_id</dt>
              <dd className="break-all">{experiment.experiment_id}</dd>
            </div>
            <div>
              <dt className="text-purple-700">variation_id</dt>
              <dd className="break-all">{experiment.variation_id}</dd>
            </div>
            <div>
              <dt className="text-purple-700">config</dt>
              <dd>
                <pre className="mt-1 overflow-x-auto rounded bg-purple-950 p-2 text-purple-50">
                  {JSON.stringify(
                    Object.fromEntries(
                      Object.entries(experiment.config).map(([key, { value }]) => [
                        key,
                        value,
                      ]),
                    ),
                    null,
                    2,
                  )}
                </pre>
              </dd>
            </div>
          </dl>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-purple-300 bg-purple-50 px-3 py-1.5 text-purple-950 shadow-lg hover:bg-purple-100"
        >
          🧪 {variantLabel}
        </button>
      )}
    </div>
  );
};
