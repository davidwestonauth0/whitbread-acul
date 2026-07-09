import React, { useState } from "react";
import AuthChallenge from "../AuthChallenge";
import OtpInput from "react-otp-input";
import Loader from "../Loader";
import GreenButton from "../GreenButton";

type VerifyEmailFormProps = {
  verifyEmailManager: any;
};

export const VerifyEmailForm: React.FC<VerifyEmailFormProps> = ({
  verifyEmailManager,
}) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
  const [otp, setOtp] = useState("");

  const handleContinue = () => {
      setIsLoading(true);

    var captcha = "";
    if (verifyEmailManager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    verifyEmailManager.submitEmailChallenge({
      captcha: verifyEmailManager.screen.isCaptchaAvailable ? captcha : "",
      code: otp,
    });
    setIsLoading(false);
  };

  const handleResend = () => {
    verifyEmailManager.resendCode();
  };

  const handleBack = () => {
    verifyEmailManager.returnToPrevious();
  };

  return (
    <div className="mb-4">
        {isLoading && (
          <div className="flex-grow flex items-center justify-center">
            <Loader />
          </div>
        )}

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

      {verifyEmailManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge siteKey={verifyEmailManager.screen.captcha.siteKey} />
        </div>
      )}
      <div className="mb-4">
        <p>
          <button
            type="button"
            onClick={handleBack}
            disabled={isLoading}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {verifyEmailManager.screen.texts.backButtonText}
          </button>
        </p>
      </div>
      <div className="mb-4">
        <p>
          <button
            type="button"
            onClick={handleResend}
            disabled={isLoading}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {verifyEmailManager.screen.texts.resendActionText}
          </button>
        </p>
      </div>
      <GreenButton
        type="submit"
        disabled={isLoading || otp.length < 6}
        onClick={handleContinue}
      >
        {verifyEmailManager.screen.texts.buttonText}
      </GreenButton>
    </div>
  );
};
