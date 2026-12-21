import React, { useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import WhiteButton from "../WhiteButton";
import { FloatLabelInput } from "../FloatLabelInput";
import { PasswordPolicyRules } from "../PasswordPolicyRules";
import { evaluatePasswordPolicy } from "../../lib/passwordPolicy";
import {
  isVariationActive,
  SIGNUP_PASSWORD_EXPERIMENT,
} from "../../lib/experiment";

type SignupPasswordFormProps = {
  signupPasswordManager: any;
};

export const SignupPasswordForm: React.FC<SignupPasswordFormProps> = ({
  signupPasswordManager,
}) => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [password, setPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const requiresCaptcha = Boolean(
    signupPasswordManager.screen?.isCaptchaAvailable && signupPasswordManager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  const isOptimisedVariant = isVariationActive(
    SIGNUP_PASSWORD_EXPERIMENT.experimentId,
    SIGNUP_PASSWORD_EXPERIMENT.variants.optimised,
    signupPasswordManager,
  );

  const showSkipPassword =
    !isOptimisedVariant && !!signupPasswordManager.screen.data?.showSkipPassword;

  const validation =
    !isOptimisedVariant && password
      ? evaluatePasswordPolicy(
          password,
          signupPasswordManager.transaction.passwordPolicy,
          signupPasswordManager.transaction.passwordComplexityPolicy,
        )
      : null;
  const isValidPassword = validation?.isValid ?? false;

  const handleSkipPassword = async () => {
    if (captchaPending) return;
    setIsLoading(true);
    try {
      await signupPasswordManager.skipPassword({
        captcha: requiresCaptcha ? captchaToken : "",
      });
    } catch (error) {
      console.error("Skip password failed:", error);
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;

    if (isOptimisedVariant) {
      await handleSkipPassword();
      return;
    }

    if (!isValidPassword) return;
    setIsLoading(true);
    const email = signupPasswordManager.screen.data.email ?? "";
    const pwd = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    signupPasswordManager.signup({
      email,
      password: pwd,
      "ulp-remember-me": rememberDevice,
      captcha: requiresCaptcha ? captchaToken : "",
    });
    setIsLoading(false);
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
              {signupPasswordManager.screen.texts?.emailPlaceholder ?? "Email address"}
            </p>
            <p className="text-sm text-gray-700 truncate">
              {signupPasswordManager.screen.data.email}
            </p>
          </div>
          {signupPasswordManager.screen.editIdentifierLink && (
            <a
              href={signupPasswordManager.screen.editIdentifierLink}
              className="text-xs font-semibold flex-shrink-0 hover:underline"
              style={{ color: "var(--brand-primary)" }}
            >
              {signupPasswordManager.screen.texts?.editEmailText ?? "Change"}
            </a>
          )}
        </div>

        {!isOptimisedVariant && (
          <>
            <div className="relative">
              <FloatLabelInput
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                value={password}
                autoComplete="new-password"
                label={signupPasswordManager.screen.texts?.passwordPlaceholder ?? "Password"}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                required
                disabled={isLoading}
                className="pr-20"
                ref={passwordRef}
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute top-px right-px bottom-px flex items-center px-3 text-xs font-semibold text-gray-500 border-l border-gray-200 bg-gray-50 rounded-r-md hover:bg-gray-100 hover:text-gray-700 transition-colors"
              >
                {isPasswordVisible
                  ? (signupPasswordManager.screen.texts?.hidePasswordText ?? "Hide")
                  : (signupPasswordManager.screen.texts?.showPasswordText ?? "Show")}
              </button>
            </div>

            <PasswordPolicyRules
              policy={signupPasswordManager.transaction.passwordPolicy}
              complexityPolicy={signupPasswordManager.transaction.passwordComplexityPolicy}
              validation={validation}
            />
          </>
        )}

        {requiresCaptcha && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={signupPasswordManager.screen.captcha.siteKey}
              onTokenChange={setCaptchaToken}
            />
          </div>
        )}

        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              disabled={isLoading}
              className="h-4 w-4 rounded border-gray-300"
            />
            {signupPasswordManager.screen.texts?.rememberMeText ??
              "Stay logged in on this device?"}
          </label>
        </div>

        <div className="mb-4">
          <div className="flex items-start gap-2 text-sm text-gray-700">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              disabled={isLoading}
              className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-gray-300"
            />
            <label htmlFor="terms" className="cursor-pointer leading-relaxed">
              I have read, understood and agree to the{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/booking-terms-and-conditions.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                Privacy Policy
              </a>
              . Find out more about{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                how we use your data
              </a>
              .
            </label>
          </div>
        </div>

        <GreenButton
          type="submit"
          disabled={isLoading || captchaPending || (!isOptimisedVariant && !isValidPassword)}
        >
          {isOptimisedVariant ? "Continue" : signupPasswordManager.screen.texts.buttonText}
        </GreenButton>
      </form>

      {showSkipPassword && (
        <div className="mt-4">
          <WhiteButton
            type="button"
            onClick={handleSkipPassword}
            disabled={isLoading || captchaPending}
          >
            {signupPasswordManager.screen.texts?.skipPasswordText ??
              "Continue without a password"}
          </WhiteButton>
        </div>
      )}
    </>
  );
};
