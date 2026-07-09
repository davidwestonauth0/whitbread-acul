import React, { useState } from "react";
import OtpInput from "react-otp-input";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import GreenButton from "../../GreenButton";
import Loader from "../../Loader";
import { ScreenLayout } from "../../ScreenLayout";

type EmailChallengeViewProps = {
  emailChallengeManager: any;
};

export const EmailChallengeView: React.FC<EmailChallengeViewProps> = ({
  emailChallengeManager,
}) => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const texts = emailChallengeManager.screen.texts;
  const numInputs = 6;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.length < numInputs) return;
    setIsLoading(true);
    try {
      await emailChallengeManager.continue({ code: otp, rememberDevice: false });
    } catch {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await emailChallengeManager.resendCode();
    } catch {
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    try {
      await emailChallengeManager.tryAnotherMethod();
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
        {texts?.description ?? "We've sent a code to"}{" "}
        <span className="font-semibold text-gray-900">
          {emailChallengeManager.screen.data?.email}
        </span>
      </p>
      <p className="text-sm text-gray-500 mb-6">
        {texts?.checkInboxText ?? "Enter the code below to continue."}
      </p>

      {isLoading && (
        <div className="flex justify-center my-2">
          <Loader />
        </div>
      )}

      <ErrorMessageNew
        title={texts?.errorTitle ?? "Could not verify code"}
        errors={emailChallengeManager.transaction.errors}
      />

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={numInputs}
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

        {emailChallengeManager.screen.data?.showRememberDevice && (
          <div className="mb-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                id="rememberDevice"
                type="checkbox"
                disabled={isLoading}
                className="h-4 w-4 rounded border-gray-300"
              />
              {texts?.rememberMeText ?? "Remember this device for 30 days"}
            </label>
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading || otp.length < numInputs}>
          {texts?.buttonText ?? "Continue"}
        </GreenButton>
      </form>

      <div className="mt-4 space-y-2">
        <div>
          <button
            type="button"
            onClick={handleResend}
            disabled={isLoading}
            className="text-sm font-semibold hover:underline disabled:opacity-50"
            style={{ color: "var(--brand-primary)" }}
          >
            {texts?.resendActionText ?? "Didn't receive an email?"}
          </button>
        </div>
        <div>
          <button
            type="button"
            onClick={handleTryAnotherMethod}
            disabled={isLoading}
            className="text-sm font-semibold hover:underline disabled:opacity-50"
            style={{ color: "var(--brand-primary)" }}
          >
            {texts?.pickAuthenticatorText ?? "Try another method"}
          </button>
        </div>
      </div>
    </ScreenLayout>
  );
};
