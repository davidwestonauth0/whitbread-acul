import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";
import GreenButton from "../../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../../FloatLabelInput"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type SMSEnrollViewProps = {
  manager: any;
};

export const SMSEnrollView: React.FC<SMSEnrollViewProps> = ({ manager }) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  var code = manager.transaction.countryCode || "us";
  var prefix = manager.transaction.countryPrefix || "1";
  code = code.toLowerCase();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    manager.continueEnrollment({ phone });
  };

  const handlePickCountryCode = async () => {
    await manager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await manager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts?.title ?? 'Set Up SMS Authentication'}
      </h2>
      <p className="text-gray-600 mb-6">{manager.screen.texts?.description ?? 'Enter your phone number to receive a verification code.'}</p>
      <ErrorMessageNew title="Could not verify you" errors={manager.transaction.errors} />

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
          {manager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div>
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {manager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </button>
      </div>
    </ScreenLayout>
  );
};
