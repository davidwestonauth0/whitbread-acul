import React, { useMemo, useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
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

type Props = {
  manager: any;
};

export const LoginForm: React.FC<Props> = ({ manager }) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const allowedIdentifiers = useMemo<IdentifierType[]>(() => {
    const identifiers = manager.getLoginIdentifiers?.() ?? null;
    if (!identifiers || identifiers.length === 0) return ["email"];
    return dedupeIdentifiers(identifiers);
  }, [manager]);

  const [activeType, setActiveType] = useState<IdentifierType>(() =>
    getDefaultIdentifierType(allowedIdentifiers, manager.screen.data?.activeIdentifierType)
  );

  const countryCodeOptions = useMemo(() => getCountryCodeOptions(manager), [manager]);
  const [countryCode, setCountryCode] = useState<string>(() => {
    const recommended = getRecommendedCountryCode(manager);
    if (recommended) return recommended;
    return countryCodeOptions?.[0]?.code ?? "";
  });

  const fieldMeta = getIdentifierFieldMeta(activeType);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const identifier = userNameRef.current?.value ?? "";

    var captcha = "";
    if (manager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    manager.login({
      identifier,
      identifierType: activeType,
      ...(activeType === "phone" && countryCode ? { phoneCountryCode: countryCode } : {}),
      captcha: manager.screen.isCaptchaAvailable ? captcha : "",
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
      <div className="mb-4">
        <form onSubmit={handleSubmit}>
          {allowedIdentifiers.length > 1 && (
            <IdentifierToggle
              options={allowedIdentifiers.map(type => ({
                value: type,
                label: manager.screen.texts?.[getIdentifierFieldMeta(type).textKey] ?? getIdentifierFieldMeta(type).fallbackLabel,
              }))}
              value={activeType}
              onChange={value => setActiveType(value as IdentifierType)}
              disabled={isLoading}
            />
          )}

          <div className="mb-4 flex gap-2">
            {activeType === "phone" && countryCodeOptions && countryCodeOptions.length > 0 && (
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
              key={activeType}
              type={fieldMeta.inputType}
              id="username"
              autoComplete={fieldMeta.autoComplete}
              label={manager.screen.texts?.[fieldMeta.textKey] ?? fieldMeta.fallbackLabel}
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              required
              autoFocus
              disabled={isLoading}
              ref={userNameRef}
            />
          </div>

          {manager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge siteKey={manager.screen.captcha.siteKey} />
            </div>
          )}

          <GreenButton
            type="submit"
            disabled={isLoading}
          >
            {manager.screen.texts.buttonText}
          </GreenButton>
        </form>
      </div>
    </>
  );
};
