// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";
import { ScreenLayout } from "../../ScreenLayout";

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
      <h2 className="text-xl text-center font-bold mb-6">
        {voiceEnrollManager.screen.texts?.title ?? 'Enroll Voice'}
      </h2>
      <p>{voiceEnrollManager.screen.texts?.description ?? 'Enter your phone number to enroll voice authentication.'}</p>
      <div className="mt-4 space-y-2"></div>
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

        <button
          type="submit"
          className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        >
          {voiceEnrollManager.screen.texts?.buttonText ?? 'Continue'}
        </button>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {voiceEnrollManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </a>
      </div>
    </ScreenLayout>
  );
};
