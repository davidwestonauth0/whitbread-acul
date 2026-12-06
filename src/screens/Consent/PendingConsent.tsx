import React, { useEffect, useState } from "react";
import PendingConsentInstance from "@auth0/auth0-acul-js/pending-consent";
import { ScreenLayout } from "../../components/ScreenLayout";
import { ErrorMessageNew } from "../../components/ErrorMessageNew";
import GreenButton from "../../components/GreenButton";

const POLL_INTERVAL_MS = 5000;

const PendingConsent: React.FC = () => {
  const [manager] = useState(() => new PendingConsentInstance());
  const [isLoading, setIsLoading] = useState(false);
  const [pollError, setPollError] = useState<string | null>(null);

  const texts = (manager.screen?.texts ?? {}) as Record<string, string>;

  useEffect(() => {
    const polling = manager.pollingManager({
      intervalMs: POLL_INTERVAL_MS,
      onCompleted: () => {
        setIsLoading(true);
        manager.continue().catch(() => {
          setIsLoading(false);
        });
      },
      onError: (error: { message?: string; responseText?: string }) => {
        setPollError(
          error?.message ??
            error?.responseText ??
            texts.pollingErrorText ??
            "Something went wrong while checking for approval."
        );
      },
    });

    polling.startPolling();
    return () => polling.stopPolling();
  }, [manager, texts.pollingErrorText]);

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      await manager.continue();
    } catch {
      setIsLoading(false);
    }
  };

  const combinedErrors = [
    ...(manager.transaction?.errors ?? []),
    ...(pollError ? [{ message: pollError }] : []),
  ];

  return (
    <ScreenLayout showBack={false}>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts.title ?? "Waiting for your approval"}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts.description ??
          "Please review and approve or deny this request in your account portal."}
      </p>

      <ErrorMessageNew errors={combinedErrors} />

      <div
        className="flex items-center gap-3 p-4 mb-6 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-600"
        role="status"
        aria-live="polite"
      >
        <span
          className="inline-block w-4 h-4 border-2 border-t-transparent rounded-full animate-spin flex-shrink-0"
          style={{ borderColor: "var(--brand-primary)", borderTopColor: "transparent" }}
        />
        <span>
          {texts.waitingText ?? "Waiting for you to complete the authorization request…"}
        </span>
      </div>

      <div className="space-y-3">
        <GreenButton type="button" onClick={handleContinue} disabled={isLoading}>
          {texts.buttonText ?? texts.continueButtonText ?? "Continue"}
        </GreenButton>
      </div>
    </ScreenLayout>
  );
};

export default PendingConsent;
