import React, { useMemo, useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import GreenButton from "../GreenButton";
import { FloatLabelInput } from "../FloatLabelInput";
import IdentifierToggle from "../IdentifierToggle";
import {
  IdentifierType,
  dedupeIdentifiers,
  getCountryCodeOptions,
  getDefaultIdentifierType,
  getIdentifierFieldMeta,
  getRecommendedCountryCode,
} from "../../lib/identifiers";
import { countryCodeToFlagEmoji } from "../../lib/countryFlag";

type LoginAndPasswordFormProps = {
  loginManager: any;
};

export const LoginAndPasswordForm: React.FC<LoginAndPasswordFormProps> = ({
  loginManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const [captchaToken, setCaptchaToken] = useState<string>("");

  const requiresCaptcha = Boolean(
    loginManager.screen?.isCaptchaAvailable && loginManager.screen?.captcha?.siteKey
  );
  const captchaPending = requiresCaptcha && !captchaToken;

  const allowedIdentifiers = useMemo<IdentifierType[]>(() => {
    const identifiers = loginManager.getLoginIdentifiers?.() ?? null;
    if (!identifiers || identifiers.length === 0) return ["email"];
    return dedupeIdentifiers(identifiers);
  }, [loginManager]);

  const [activeType, setActiveType] = useState<IdentifierType>(() =>
    getDefaultIdentifierType(allowedIdentifiers, loginManager.screen.data?.activeIdentifierType)
  );

  const countryCodeOptions = useMemo(() => getCountryCodeOptions(loginManager), [loginManager]);
  const [countryCode, setCountryCode] = useState<string>(() => {
    const recommended = getRecommendedCountryCode(loginManager);
    if (recommended) return recommended;
    return countryCodeOptions?.[0]?.code ?? "";
  });

  const fieldMeta = getIdentifierFieldMeta(activeType);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    const identifier = userNameRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    loginManager.login({
      identifier,
      identifierType: activeType,
      ...(activeType === "phone" && countryCode ? { phoneCountryCode: countryCode } : {}),
      password,
      captcha: requiresCaptcha ? captchaToken : "",
    });
  };

  return (
    <div className="mb-4">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <p>{loginManager.screen.texts.description}</p>

          {allowedIdentifiers.length > 1 && (
            <IdentifierToggle
              options={allowedIdentifiers.map(type => ({
                value: type,
                label: loginManager.screen.texts?.[getIdentifierFieldMeta(type).textKey] ?? getIdentifierFieldMeta(type).fallbackLabel,
              }))}
              value={activeType}
              onChange={value => setActiveType(value as IdentifierType)}
            />
          )}

          <div className="flex gap-2">
            {activeType === "phone" && countryCodeOptions && countryCodeOptions.length > 0 && (
              <select
                value={countryCode}
                onChange={e => setCountryCode(e.target.value)}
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
              key={activeType}
              type={fieldMeta.inputType}
              id="username"
              autoComplete={fieldMeta.autoComplete}
              label={loginManager.screen.texts?.[fieldMeta.textKey] ?? fieldMeta.fallbackLabel}
              ref={userNameRef}
              required
            />
          </div>
        </div>

        <div className="mb-4">
          <FloatLabelInput
            type="password"
            id="password"
            label={loginManager.screen.texts.passwordPlaceholder}
            ref={passwordRef}
            required
            autoFocus
          />
        </div>

        {requiresCaptcha && (
          <div className="mb-4">
            <AuthChallenge
              siteKey={loginManager.screen.captcha.siteKey}
              onTokenChange={setCaptchaToken}
            />
          </div>
        )}

        <GreenButton type="submit" disabled={captchaPending}>
          {loginManager.screen.texts.passwordPlaceholder}
        </GreenButton>
      </form>
    </div>
  );
};
