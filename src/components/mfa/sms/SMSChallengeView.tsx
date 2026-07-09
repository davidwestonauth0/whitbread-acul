import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import Loader from "../../Loader";
import OtpInput from "react-otp-input";
import GreenButton from "../../GreenButton"; // Assuming you have this

type SMSChallengeViewProps = {
  smsChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SMSChallengeView: React.FC<SMSChallengeViewProps> = ({
  smsChallengeManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [otp, setOtp] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    try {
      await smsChallengeManager.continueMfaSmsChallenge({
        code: otp,
        rememberDevice,
      });
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles the resend code action
   */
  const handleResendCode = async (): Promise<void> => {
    setIsLoading(true);

    try {
      console.log("in resend");
      await smsChallengeManager.resendCode();
      // Could set a success message here if needed
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles switching to SMS verification
   */
  const handleSwitchToVoice = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await smsChallengeManager.getACall();
    } catch (err) {
      setIsLoading(false);
    }
  };

  /**
   * Handles navigating to pick a different phone number
   */
  const handlePickPhone = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await smsChallengeManager.pickSms();
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  };

  /**
   * Handles navigating to try another MFA method
   */
  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await smsChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {smsChallengeManager.screen.texts.title}
      </h2>
      <ErrorMessageNew title="Could not verify you" errors={smsChallengeManager.transaction.errors} />
      <p className="text-gray-600 mb-6">{smsChallengeManager.screen.texts.description} <b>{smsChallengeManager.screen.data.phoneNumber}</b></p>
      {smsChallengeManager.user.enrolledPhoneNumbers &&
        smsChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
          <div>
            <button
              type="button"
              onClick={handlePickPhone}
              disabled={isLoading}
              className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
            >
              {smsChallengeManager.screen.texts.editText}
            </button>
          </div>
        )}
        {isLoading && (
          <div className="flex-grow flex items-center justify-center">
            <Loader />
          </div>
        )}
      <form onSubmit={handleSubmit}>
          <p>{smsChallengeManager.screen.texts.placeholder}</p>
            <div>
              <button
                type="button"
                onClick={handleResendCode}
                disabled={isLoading}
                className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
              >
                {smsChallengeManager.screen.texts.resendText} {smsChallengeManager.screen.texts.resendActionText}
              </button>
            </div>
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

        {smsChallengeManager.screen.data.showRememberDevice && (
          <div className="mb-4">
            <label
              htmlFor="rememberDevice"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
            >
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                ref={rememberDeviceRef}
                disabled={isLoading}
                className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
              />
              {smsChallengeManager.screen.texts.rememberMeText}
            </label>
          </div>
        )}

        <GreenButton
          type="submit"
          disabled={isLoading || otp.length < 6}
        >
          {smsChallengeManager.screen.texts.buttonText}
        </GreenButton>
      </form>

      {smsChallengeManager.screen.data.showLinkVoice && (
        <div>
          <button
            type="button"
            onClick={handleSwitchToVoice}
            disabled={isLoading}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {smsChallengeManager.screen.texts?.getACallText ?? 'Get a voice call instead'}
          </button>
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {smsChallengeManager.screen.texts.pickAuthenticatorText}
        </button>
      </div>
    </ScreenLayout>
  );
};
