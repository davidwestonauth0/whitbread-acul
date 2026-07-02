// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";
import GreenButton from "../../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../../FloatLabelInput"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type SMSEnrollViewProps = {
  smsEnrollManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (phone: string) => void;
};

//const phone = phoneRef.current?.value ?? "";

export const SMSEnrollView: React.FC<SMSEnrollViewProps> = ({
  smsEnrollManager,
  onContinue,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  var code = smsEnrollManager.transaction.countryCode || "us";
  var prefix = smsEnrollManager.transaction.countryPrefix || "1";
  code = code.toLowerCase();
  console.log(code);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    onContinue(phone);
  };

  const handlePickCountryCode = async () => {
    await smsEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await smsEnrollManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {smsEnrollManager.screen.texts?.title ?? 'Set Up SMS Authentication'}
      </h2>
      <p>{smsEnrollManager.screen.texts?.description ?? 'Enter your phone number to receive a verification code.'}</p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="Could not verify you" errors={smsEnrollManager.transaction.errors} />

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="countryCode"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Country Code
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
          <FloatLabelInput
            type="phone"
            id="phone"
            label="Phone Number"
            autoFocus
            required
            ref={phoneRef}
          />
        </div>

        <GreenButton
          type="submit"
        >
          {smsEnrollManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {smsEnrollManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </a>
      </div>
    </ScreenLayout>
  );
};
