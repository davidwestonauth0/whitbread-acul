import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

type VoiceEnrollViewProps = {
  voiceEnrollManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const VoiceEnrollView: React.FC<VoiceEnrollViewProps> = ({
  voiceEnrollManager,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  var code = voiceEnrollManager.transaction.countryCode || "us";
  var prefix = voiceEnrollManager.transaction.countryPrefix || "1";
  code = code.toLowerCase();
  console.log(code);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    voiceEnrollManager.continue({ phone });
  };

  const handlePickCountryCode = async () => {
    await voiceEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await voiceEnrollManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {voiceEnrollManager.screen.texts?.title ?? 'Enroll Voice'}
      </h2>
      <p className="text-gray-600 mb-6">{voiceEnrollManager.screen.texts?.description ?? 'Enter your phone number to enroll voice authentication.'}</p>
      <ErrorMessageNew title="An error occurred" errors={voiceEnrollManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="countryCode"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {voiceEnrollManager.screen.texts?.countryCodeLabel ?? 'Country Code'}
          </label>
          <PhoneInput
            country={code}
            enableSearch={true}
            countryCodeEditable={false}
            value={prefix}
            inputClass="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disableCountryCode={true}
            onClick={handlePickCountryCode}
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {voiceEnrollManager.screen.texts?.phoneNumberLabel ?? 'Phone Number'}
          </label>
          <input
            type="phone"
            id="phone"
            autoFocus
            className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            required
            ref={phoneRef}
          />
        </div>

        <GreenButton type="submit">
          {voiceEnrollManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="text-center">
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {voiceEnrollManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
