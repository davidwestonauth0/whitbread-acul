// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import PhoneInput from "react-country-phone-input";
import "react-country-phone-input/lib/style.css";
import GreenButton from "../../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../../FloatLabelInput"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type PhoneEnrollViewProps = {
  phoneEnrollManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PhoneEnrollView: React.FC<PhoneEnrollViewProps> = ({
  phoneEnrollManager,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  const smsCheckRef = useRef<HTMLInputElement>(null);
  const voiceCheckRef = useRef<HTMLInputElement>(null);
  var code = phoneEnrollManager.transaction.countryCode || "us";
  var prefix = phoneEnrollManager.transaction.countryPrefix || "1";
  code = code.toLowerCase();
  console.log(code);

  const onContinue = (phone: string, type: "sms" | "voice") => {
    phoneEnrollManager.continueEnrollment({ phone, type });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const phone = phoneRef.current?.value ?? "";
    const smsCheck = smsCheckRef.current?.checked ?? false;
    const voiceCheck = voiceCheckRef.current?.checked ?? false;
    if (voiceCheck) {
      onContinue(phone, "voice");
    } else if (smsCheck) {
      onContinue(phone, "sms");
    }
  };

  const handlePickCountryCode = async () => {
    await phoneEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    await phoneEnrollManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {phoneEnrollManager.screen.texts?.title ?? 'Secure Your Account'}
      </h2>
      <p>{phoneEnrollManager.screen.texts?.description ?? 'Add your phone number to enable two-factor authentication.'}</p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="Could not verify you" errors={phoneEnrollManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="countryCode"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {phoneEnrollManager.screen.texts?.countryCodeLabel ?? 'Country Code'}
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
            autoFocus
            label={phoneEnrollManager.screen.texts?.phoneLabel ?? 'Phone Number'}
            placeholder={phoneEnrollManager.screen.texts?.phonePlaceholder ?? 'Enter your phone number'}
            required
            ref={phoneRef}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {phoneEnrollManager.screen.texts?.selectDeliveryMethodText ?? 'How do you want to receive the code?'}
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <input type="radio" value="sms" ref={smsCheckRef} />
              {phoneEnrollManager.screen.texts?.smsOptionText ?? 'Text message'}
            </label>
            <label className="flex items-center gap-1">
              <input type="radio" value="voice" ref={voiceCheckRef} />
              {phoneEnrollManager.screen.texts?.voiceOptionText ?? 'Voice call'}
            </label>
          </div>
        </div>

        <GreenButton
          type="submit"
        >
          {phoneEnrollManager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {phoneEnrollManager.screen.texts?.pickAuthenticatorText ?? 'Try another method'}
        </a>
      </div>
    </ScreenLayout>
  );
};
