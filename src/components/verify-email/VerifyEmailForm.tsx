import React, { useState } from "react";
import AuthChallenge from "../AuthChallenge";
import OtpInput from "react-otp-input";
import Loader from "../Loader";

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
      <div className="mt-4 space-y-2"></div>
        {isLoading && (
          <div className="flex-grow flex items-center justify-center">
            <Loader />
          </div>
        )}

        <div className="mt-4 space-y-2"></div>
        <div className="mb-4">
          <OtpInput
            value={otp}
            inputStyle="inputStyle"
            inputType="number"
            onChange={setOtp}
            numInputs={6}
            renderSeparator={<span></span>}
            renderInput={(props) => <input {...props} />}
          />
          <div className="mt-4 space-y-2"></div>
        </div>

      {verifyEmailManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge siteKey={verifyEmailManager.screen.captcha.siteKey} />
        </div>
      )}
      <div className="mb-4">
        <p>
          <a onClick={handleBack} className="text-nextBlack underline bold">
            {verifyEmailManager.screen.texts.backButtonText}
          </a>
        </p>
      </div>
      <div className="mt-4 space-y-2"></div>
      <div className="mb-4">
        <p>
          <a onClick={handleResend} className="text-nextBlack underline bold">
            {verifyEmailManager.screen.texts.resendActionText}
          </a>
        </p>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        onClick={handleContinue}
      >
        {verifyEmailManager.screen.texts.buttonText}
      </button>
    </div>
  );
};
