import React, { useEffect, useMemo, useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import { FloatLabelInput } from "../FloatLabelInput";
import {
  IdentifierType,
  getCountryCodeOptions,
  getIdentifierFieldMeta,
  getRecommendedCountryCode,
} from "../../lib/identifiers";
import { countryCodeToFlagEmoji } from "../../lib/countryFlag";

type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({ signupIdManager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [captchaToken, setCaptchaToken] = useState<string>("");

  const requiresCaptcha = Boolean(
    signupIdManager.screen?.isCaptchaAvailable && signupIdManager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  const org = signupIdManager.organization;
  const isOrgInvite = !!(org?.displayName ?? org?.name);

  const [{ prefillEmail, isAutoSubmitting }] = useState(() => {
    if (isOrgInvite) return {
      prefillEmail: signupIdManager.untrustedData.submittedFormData?.email as string | undefined,
      isAutoSubmitting: false,
    };
    const stored = sessionStorage.getItem("org_select_email") ?? "";
    if (stored) sessionStorage.removeItem("org_select_email");
    return {
      prefillEmail: (stored || signupIdManager.untrustedData.submittedFormData?.email) as string | undefined,
      isAutoSubmitting: !!stored && !signupIdManager.screen.isCaptchaAvailable,
    };
  });

  const enabledIdentifiers = useMemo<IdentifierType[]>(() => {
    const identifiers = signupIdManager.getSignupIdentifiers?.() ?? null;
    if (!identifiers || identifiers.length === 0) return ["email"];
    return identifiers.map((identifier: { type: IdentifierType }) => identifier.type);
  }, [signupIdManager]);

  const requiredIdentifiers = useMemo<Set<IdentifierType>>(() => {
    const identifiers = signupIdManager.getSignupIdentifiers?.() ?? null;
    if (!identifiers) return new Set(["email"]);
    return new Set(
      identifiers
        .filter((identifier: { required: boolean }) => identifier.required)
        .map((identifier: { type: IdentifierType }) => identifier.type)
    );
  }, [signupIdManager]);

  const showPhone = enabledIdentifiers.includes("phone");
  const showUsername = enabledIdentifiers.includes("username");

  const countryCodeOptions = useMemo(() => getCountryCodeOptions(signupIdManager), [signupIdManager]);
  const [countryCode, setCountryCode] = useState<string>(() => {
    const recommended = getRecommendedCountryCode(signupIdManager);
    if (recommended) return recommended;
    return countryCodeOptions?.[0]?.code ?? "";
  });

  useEffect(() => {
    if (isAutoSubmitting) {
      signupIdManager.signup({ email: prefillEmail ?? "", captcha: "" });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setIsLoading(true);
    const email = (isOrgInvite ? prefillEmail : emailRef.current?.value) ?? "";
    const phone = showPhone ? (phoneRef.current?.value ?? "") : "";
    const username = showUsername ? (usernameRef.current?.value ?? "") : "";
    signupIdManager.signup({
      email,
      ...(showUsername ? { username } : {}),
      ...(showPhone ? { phone, ...(countryCode ? { phoneCountryCode: countryCode } : {}) } : {}),
      captcha: requiresCaptcha ? captchaToken : "",
    });
    setIsLoading(false);
  };

  if (isAutoSubmitting) {
    return (
      <div className="flex-grow flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const phoneMeta = getIdentifierFieldMeta("phone");
  const usernameMeta = getIdentifierFieldMeta("username");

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
          autoFocus={!isOrgInvite}
          label={signupIdManager.screen.texts.emailPlaceholder}
          required={requiredIdentifiers.has("email")}
          disabled={isLoading || isOrgInvite}
          readOnly={isOrgInvite}
          defaultValue={prefillEmail}
          ref={emailRef}
        />

        {showUsername && (
          <FloatLabelInput
            type="text"
            id="username"
            autoComplete={usernameMeta.autoComplete}
            label={signupIdManager.screen.texts?.[usernameMeta.textKey] ?? usernameMeta.fallbackLabel}
            required={requiredIdentifiers.has("username")}
            disabled={isLoading}
            ref={usernameRef}
          />
        )}

        {showPhone && (
          <div className="mb-4 flex gap-2">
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
              id="phone"
              autoComplete={phoneMeta.autoComplete}
              label={signupIdManager.screen.texts?.[phoneMeta.textKey] ?? phoneMeta.fallbackLabel}
              required={requiredIdentifiers.has("phone")}
              disabled={isLoading}
              ref={phoneRef}
            />
          </div>
        )}

        {requiresCaptcha && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={signupIdManager.screen.captcha.siteKey}
              onTokenChange={setCaptchaToken}
            />
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading || captchaPending}>
          {signupIdManager.screen.texts.buttonText}
        </GreenButton>
      </form>
    </>
  );
};
