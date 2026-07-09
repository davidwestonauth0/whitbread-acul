import React, { useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import OtpInput from "react-otp-input";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";
import { FloatLabelInput } from "../FloatLabelInput";

type LoginEmailPasswordlessFormProps = {
  loginPasswordlessEmailManager: any;
};

export const LoginEmailPasswordlessForm: React.FC<LoginEmailPasswordlessFormProps> = ({
  loginPasswordlessEmailManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const texts = loginPasswordlessEmailManager.screen.texts;
  const isSignup =
    loginPasswordlessEmailManager.untrustedData.authorizationParams
      .screen_hint === "signup";

  const handleEmailChange = () => {
    setIsLoading(true);
    window.location.href =
      loginPasswordlessEmailManager.screen.editIdentifierLink;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    let captcha = "";
    if (loginPasswordlessEmailManager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    loginPasswordlessEmailManager.submitCode({
      email: loginPasswordlessEmailManager.screen.data.username,
      code: otp,
      "ulp-remember-me": rememberDevice,
      captcha: loginPasswordlessEmailManager.screen.isCaptchaAvailable
        ? captcha
        : "",
    });
  };

  return (
    <>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <FloatLabelInput
          type="email"
          id="email"
          label={texts?.emailPlaceholder ?? "Email"}
          value={loginPasswordlessEmailManager.screen.data.username}
          disabled={isLoading}
          onClick={handleEmailChange}
          onFocus={handleEmailChange}
          required
          readOnly
        />

        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">
            {texts?.otpSectionTitle ?? "One-time passcode"}
          </p>
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={4}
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

        <div className="mb-4 text-sm text-gray-600">
          {texts?.resendPromptText ?? "Didn't receive anything?"}{" "}
          <a
            onClick={loginPasswordlessEmailManager.resendCode}
            href="#"
            className="text-[#00798E] font-semibold hover:underline"
          >
            {texts?.resendActionText ?? "Resend code"}
          </a>
        </div>

        {loginPasswordlessEmailManager.screen.isCaptchaAvailable && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={loginPasswordlessEmailManager.screen.captcha.siteKey}
            />
          </div>
        )}

        {!isSignup && (
          <div className="mb-4">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                disabled={isLoading}
                ref={rememberDeviceRef}
                className="h-4 w-4 rounded border-gray-300"
              />
              {texts?.rememberMeText ?? "Stay logged in on this device?"}
            </label>
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading || otp.length < 4}>
          {texts?.buttonText ?? "Continue"}
        </GreenButton>
      </form>

      {!isSignup && (
        <>
          <div className="relative flex items-center my-6">
            <div className="flex-1 border-t border-gray-200" />
            <span className="px-3 text-sm text-gray-400 bg-white">
              {texts?.separatorText ?? "or"}
            </span>
            <div className="flex-1 border-t border-gray-200" />
          </div>

          <form method="post" id="trigger-password" data-form-secondary="true">
            <input
              type="hidden"
              name="state"
              value={loginPasswordlessEmailManager.transaction.state}
            />
            <input type="hidden" name="connection" value="hotel-zero" />
            <WhiteButton type="submit">
              {texts?.switchToPasswordActionText ?? "Login with your password"}
            </WhiteButton>
          </form>
        </>
      )}
    </>
  );
};
