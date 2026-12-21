import React, { useMemo, useRef, useState } from "react";
import { ScreenLayout } from "../ScreenLayout";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { FloatLabelInput } from "../FloatLabelInput";
import GreenButton from "../GreenButton";
import Loader from "../Loader";
import AuthChallenge from "../AuthChallenge";
import {
  IdentifierType,
  getCountryCodeOptions,
  getIdentifierFieldMeta,
  getRecommendedCountryCode,
} from "../../lib/identifiers";
import { countryCodeToFlagEmoji } from "../../lib/countryFlag";

type SignupCombinedViewProps = { manager: any };

export const SignupCombinedView: React.FC<SignupCombinedViewProps> = ({ manager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const requiresCaptcha = Boolean(
    manager.screen?.isCaptchaAvailable && manager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  const enabledIdentifiers = useMemo<IdentifierType[]>(() => {
    const identifiers = manager.getSignupIdentifiers?.() ?? null;
    if (!identifiers || identifiers.length === 0) return ["email"];
    return identifiers.map((identifier: { type: IdentifierType }) => identifier.type);
  }, [manager]);

  const requiredIdentifiers = useMemo<Set<IdentifierType>>(() => {
    const identifiers = manager.getSignupIdentifiers?.() ?? null;
    if (!identifiers) return new Set(["email"]);
    return new Set(
      identifiers
        .filter((identifier: { required: boolean }) => identifier.required)
        .map((identifier: { type: IdentifierType }) => identifier.type)
    );
  }, [manager]);

  const showPhone = enabledIdentifiers.includes("phone");
  const showUsername = enabledIdentifiers.includes("username");

  const countryCodeOptions = useMemo(() => getCountryCodeOptions(manager), [manager]);
  const [countryCode, setCountryCode] = useState<string>(() => {
    const recommended = getRecommendedCountryCode(manager);
    if (recommended) return recommended;
    return countryCodeOptions?.[0]?.code ?? "";
  });

  const phoneMeta = getIdentifierFieldMeta("phone");
  const usernameMeta = getIdentifierFieldMeta("username");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    const phoneNumber = showPhone ? (phoneRef.current?.value ?? "") : "";
    const username = showUsername ? (usernameRef.current?.value ?? "") : "";
    try {
      await manager.signup({
        email,
        ...(showUsername ? { username } : {}),
        ...(showPhone ? { phoneNumber, ...(countryCode ? { phoneCountryCode: countryCode } : {}) } : {}),
        captcha: requiresCaptcha ? captchaToken : "",
      });
    } catch {
      setIsLoading(false);
    }
  };

  const handleSocialSignup = async (connection: string) => {
    try {
      await manager.federatedSignup({ connection });
    } catch {
      console.error("Social signup failed");
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? "Create your account"}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? "Sign up for free to manage your bookings and access exclusive deals."}
      </p>
      <ErrorMessageNew title="Could not create your account" errors={manager.transaction?.errors} />
      {isLoading && <div className="flex justify-center my-4"><Loader /></div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <FloatLabelInput
          type="email"
          id="email"
          label={manager.screen?.texts?.emailPlaceholder ?? "Email address"}
          autoFocus
          required={requiredIdentifiers.has("email")}
          disabled={isLoading}
          ref={emailRef}
        />

        {showUsername && (
          <FloatLabelInput
            type="text"
            id="username"
            autoComplete={usernameMeta.autoComplete}
            label={manager.screen?.texts?.[usernameMeta.textKey] ?? usernameMeta.fallbackLabel}
            required={requiredIdentifiers.has("username")}
            disabled={isLoading}
            ref={usernameRef}
          />
        )}

        {showPhone && (
          <div className="flex gap-2">
            {countryCodeOptions && countryCodeOptions.length > 0 && (
              <select
                value={countryCode}
                onChange={e => setCountryCode(e.target.value)}
                disabled={isLoading}
                className="px-2 py-2 border border-black-300 rounded-md focus:outline-none bg-white text-sm"
                aria-label="Country code"
              >
                {countryCodeOptions.map(option => (
                  <option key={`${option.code}-${option.dialCode}`} value={option.code}>
                    {countryCodeToFlagEmoji(option.code)} {option.dialCode}
                  </option>
                ))}
              </select>
            )}
            <FloatLabelInput
              type="tel"
              id="phoneNumber"
              autoComplete={phoneMeta.autoComplete}
              label={manager.screen?.texts?.[phoneMeta.textKey] ?? phoneMeta.fallbackLabel}
              required={requiredIdentifiers.has("phone")}
              disabled={isLoading}
              ref={phoneRef}
            />
          </div>
        )}

        {requiresCaptcha && (
          <AuthChallenge
            siteKey={manager.screen.captcha.siteKey}
            onTokenChange={setCaptchaToken}
          />
        )}
        <GreenButton type="submit" disabled={isLoading || captchaPending}>
          {manager.screen?.texts?.buttonText ?? "Create account"}
        </GreenButton>
      </form>

      {manager.transaction?.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">{manager.screen?.texts?.separatorText ?? "Or continue with"}</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {manager.transaction.alternateConnections.map((conn: any) => (
              <button
                key={conn.name}
                type="button"
                onClick={() => handleSocialSignup(conn.name)}
                className="w-full bg-white border border-gray-300 rounded-full py-3 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {conn.options?.displayName ?? conn.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-6 text-sm text-center text-gray-600">
        {manager.screen?.texts?.footerText ?? "Already have an account?"}{" "}
        <a href={manager.screen?.links?.login} className="text-[#00798E] font-semibold hover:underline">
          {manager.screen?.texts?.loginActionLinkText ?? "Sign in"}
        </a>
      </p>
    </ScreenLayout>
  );
};
