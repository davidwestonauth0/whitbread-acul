import React, { useState } from "react";
import { type MfaLoginFactorType } from "@auth0/auth0-acul-js/mfa-login-options";
import { ScreenLayout } from "../ScreenLayout";
import GreenButton from "../GreenButton";

const FACTOR_LABELS: Record<string, string> = {
  "push-notification": "Push Notification (Premier Inn App)",
  "otp": "One-Time Password (Authenticator App)",
  "sms": "SMS",
  "email": "Email",
  "phone": "Phone Call or SMS",
  "voice": "Voice Call",
  "recovery-code": "Recovery Code",
  "duo": "Duo",
  "webauthn-roaming": "Security Key",
  "webauthn-platform": "Device (Passkey)",
};

type ChallengeOptionsViewProps = { manager: any };

export const ChallengeOptionsView: React.FC<ChallengeOptionsViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);
  const texts = manager.screen.texts;
  const factors: string[] = manager.tenant.enabledFactors ?? [];

  const handleSelect = async (factor: string) => {
    setIsLoading(true);
    try {
      await manager.enroll({ action: factor as MfaLoginFactorType });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Choose a verification method"}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? "Select how you'd like to verify your identity."}
      </p>
      <div className="space-y-3">
        {factors.map((factor) => (
          <GreenButton
            key={factor}
            type="button"
            onClick={() => handleSelect(factor)}
            disabled={isLoading}
          >
            {FACTOR_LABELS[factor] ?? factor}
          </GreenButton>
        ))}
      </div>
    </ScreenLayout>
  );
};
