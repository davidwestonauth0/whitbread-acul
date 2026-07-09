import React, { useState } from "react";
import OtpInput from "react-otp-input";
import { ScreenLayout } from "../ScreenLayout";
import { ErrorMessageNew } from "../ErrorMessageNew";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";

type EmailIdentifierChallengeViewProps = {
  manager: any;
};

export const EmailIdentifierChallengeView: React.FC<EmailIdentifierChallengeViewProps> = ({ manager }) => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const texts = manager.screen.texts;
  const email = manager.screen.data?.email;
  const showSwitchToPassword = manager.screen.data?.showSwitchToPasswordButton;
  const resendLimitReached = manager.screen.data?.resendLimitReached;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsLoading(true);
    try {
      await manager.submitEmailChallenge({ code: otp });
    } catch {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await manager.resendCode();
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwitchToPassword = async () => {
    setIsLoading(true);
    try {
      await manager.switchToPassword();
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Check your email"}
      </h1>
      <p className="text-gray-600 mb-1">
        {texts?.codeSentText ?? "We've sent a one-time code to"}{" "}
        {email && <span className="font-semibold text-gray-900">{email}</span>}.
      </p>
      <p className="text-sm text-gray-500 mb-6">
        {texts?.checkInboxText ?? "Please check your inbox and enter the code below."}
      </p>

      <ErrorMessageNew
        title={texts?.errorTitle ?? "Could not verify your email"}
        errors={manager.transaction.errors}
      />

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputType="number"
            renderInput={(props) => (
              <input
                {...props}
                className="flex-1 min-w-0 h-12 text-center border border-gray-300 rounded-lg text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-[var(--brand-primary)]"
              />
            )}
            containerStyle={{ display: "flex", gap: "8px" }}
          />
        </div>

        {!resendLimitReached && (
          <div className="mb-4 text-sm text-gray-600">
            {texts?.resendPromptText ?? "Didn't receive a code?"}{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={isLoading}
              className="text-[#00798E] font-semibold hover:underline disabled:opacity-50"
            >
              {texts?.resendActionText ?? "Resend code"}
            </button>
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading || otp.length < 6}>
          {texts?.buttonText ?? "Continue"}
        </GreenButton>
      </form>

      {showSwitchToPassword && (
        <div className="mt-4">
          <WhiteButton
            type="button"
            onClick={handleSwitchToPassword}
            disabled={isLoading}
          >
            {texts?.switchToPasswordText ?? "Use password instead"}
          </WhiteButton>
        </div>
      )}
    </ScreenLayout>
  );
};
