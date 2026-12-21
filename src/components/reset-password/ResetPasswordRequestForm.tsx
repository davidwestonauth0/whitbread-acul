import React, { useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";
import { FloatLabelInput } from "../FloatLabelInput";

type ResetPasswordRequestFormProps = {
  resetPasswordRequestManager: any;
};

function getPrefillValue(manager: any): string {
  return (
    manager.screen.data?.email ??
    manager.screen.data?.username ??
    manager.untrustedData.submittedFormData?.email ??
    manager.untrustedData.submittedFormData?.username ??
    manager.untrustedData.authorizationParams?.login_hint ??
    ""
  );
}

export const ResetPasswordRequestForm: React.FC<ResetPasswordRequestFormProps> = ({
  resetPasswordRequestManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const prefill = getPrefillValue(resetPasswordRequestManager);
  const requiresCaptcha = Boolean(
    resetPasswordRequestManager.screen?.isCaptchaAvailable &&
      resetPasswordRequestManager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setIsLoading(true);
    const username = userNameRef.current?.value ?? "";
    resetPasswordRequestManager.resetPassword({
      username,
      captcha: requiresCaptcha ? captchaToken : "",
    });
  };

  const handleSendOtp = async () => {
    const username = userNameRef.current?.value ?? "";
    if (!username) return;
    setIsLoading(true);
    localStorage.setItem("sendOtp", username);
    resetPasswordRequestManager?.backToLogin();
  };

  return (
    <div className="mb-4">
      {isLoading && (
        <div className="flex justify-center my-4">
          <Loader />
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <p className="text-sm text-gray-600 mb-4">
          Enter your mobile number or email address and we'll help you get access to your account.
        </p>

        <FloatLabelInput
          type="text"
          id="username"
          autoFocus
          label={resetPasswordRequestManager.screen.texts.emailPlaceholder}
          defaultValue={prefill}
          required
          disabled={isLoading}
          ref={userNameRef}
        />

        {requiresCaptcha && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={resetPasswordRequestManager.screen.captcha.siteKey}
              onTokenChange={setCaptchaToken}
            />
          </div>
        )}

        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-800 mb-0.5">Password Reset</p>
          <p className="text-sm text-gray-600">
            We'll send you a link to reset your password via <strong>text message</strong> and <strong>email</strong>.
          </p>
        </div>

        <GreenButton type="submit" disabled={isLoading || captchaPending}>
          {resetPasswordRequestManager.screen.texts.buttonText}
        </GreenButton>

        <div className="relative flex items-center my-5">
          <div className="flex-1 border-t border-gray-200" />
          <span className="px-3 text-xs text-gray-400 bg-white">OR</span>
          <div className="flex-1 border-t border-gray-200" />
        </div>

        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-800 mb-0.5">One Time Passcode</p>
          <p className="text-sm text-gray-600">
            We'll send you a one-time passcode via <strong>text message</strong> and <strong>email</strong> that will allow you to sign in.
          </p>
        </div>

        <WhiteButton onClick={handleSendOtp} type="button" disabled={isLoading}>
          Send One Time Passcode
        </WhiteButton>
      </form>
    </div>
  );
};
