import React, { useRef, useEffect, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import { AuthLinks } from "../AuthLinks";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";
import { FloatLabelInput } from "../FloatLabelInput";

type LoginPasswordFormProps = {
  loginPasswordManager: any;
};

export const LoginPasswordForm: React.FC<LoginPasswordFormProps> = ({
  loginPasswordManager,
}) => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [captchaToken, setCaptchaToken] = useState<string>("");
  const texts = loginPasswordManager.screen.texts;

  const requiresCaptcha = Boolean(
    loginPasswordManager.screen?.isCaptchaAvailable && loginPasswordManager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  useEffect(() => {
    if (localStorage.getItem("sendOtp")) {
      localStorage.removeItem("sendOtp");
      const form = document.getElementById("trigger-email-passwordless") as HTMLFormElement;
      form.submit();
    } else {
      setIsLoading(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setIsLoading(true);
    const username = loginPasswordManager.screen.data.username ?? "";
    const password = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    loginPasswordManager.login({
      username,
      password,
      "ulp-remember-me": rememberDevice,
      captcha: requiresCaptcha ? captchaToken : "",
    });
  };

  const handleSwitchToOtp = async () => {
    setIsLoading(true);
    try {
      await loginPasswordManager.switchToOtp();
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4 px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-md flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-gray-400 mb-0.5">
              {texts?.usernamePlaceholder ?? "Email address"}
            </p>
            <p className="text-sm text-gray-700 truncate">
              {loginPasswordManager.screen.data.username}
            </p>
          </div>
          {loginPasswordManager.screen.editIdentifierLink && (
            <a
              href={loginPasswordManager.screen.editIdentifierLink}
              className="text-xs font-semibold flex-shrink-0 hover:underline"
              style={{ color: "var(--brand-primary)" }}
            >
              {texts?.editEmailText ?? "Change"}
            </a>
          )}
        </div>

        <FloatLabelInput
          id="password"
          label={texts?.passwordPlaceholder ?? "Password"}
          type="password"
          autoFocus
          autoComplete="current-password"
          ref={passwordRef}
          disabled={isLoading}
          required
        />

        {loginPasswordManager.screen.links && (
          <AuthLinks
            resetPasswordLink={loginPasswordManager.screen.resetPasswordLink}
            resetPasswordText={texts?.forgotPasswordText}
          />
        )}

        {requiresCaptcha && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={loginPasswordManager.screen.captcha.siteKey}
              onTokenChange={setCaptchaToken}
            />
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading || captchaPending}>
          {texts.buttonText}
        </GreenButton>

        <div className="mt-3">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              disabled={isLoading}
              className="h-4 w-4 rounded border-gray-300"
            />
            {texts?.rememberDeviceText ?? "Stay logged in on this device?"}
          </label>
        </div>
      </form>

      {loginPasswordManager.screen.data?.showSwitchToOtpButton && (
        <>
          <div className="relative flex items-center my-6">
            <div className="flex-1 border-t border-gray-200" />
            <span className="px-3 text-sm text-gray-400 bg-white">
              {texts?.separatorText ?? "or"}
            </span>
            <div className="flex-1 border-t border-gray-200" />
          </div>

          <h2 className="text-base font-semibold text-gray-900 mb-1">
            {texts?.otpSectionTitle ?? "One Time Passcode"}
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            {texts?.otpDescription ?? "We'll send you a one time passcode via text message and email that will allow you to sign in."}
          </p>

          <WhiteButton type="button" onClick={handleSwitchToOtp} disabled={isLoading}>
            {texts?.sendOtpButtonText ?? "Send One Time Passcode"}
          </WhiteButton>
        </>
      )}
    </>
  );
};
