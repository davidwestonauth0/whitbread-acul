import React from "react";
import MfaCountryCodes from "@auth0/auth0-acul-js/mfa-country-codes";
import PhoneInput from "react-country-phone-input";
import { ScreenLayout } from "../../ScreenLayout";
import "react-country-phone-input/lib/style.css";

const SMSCountryCodesView: React.FC = () => {
  const mfaCountryCodes = new MfaCountryCodes();
  var code = mfaCountryCodes.transaction.countryCode || "us";
  code = code.toLowerCase();

  const handleCountrySelect = async (
    value: string,
    data: any,
    event: any,
    formattedValue: string
  ) => {
      console.log(data);
      console.log(event);
      console.log(formattedValue);
      console.log(value);
    try {
      await mfaCountryCodes.selectCountryCode({
        country_code: data.countryCode.toUpperCase(),
        phone_prefix: data.dialCode,
      });
    } catch (error) {
      console.error("Failed to select country code:", error);
    }
  };

  const handleGoBack = async () => {
    try {
      await mfaCountryCodes.goBack();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  <PhoneInput
    country={code}
    enableSearch={true}
    countryCodeEditable={false}
    disableCountryCode={false}
    onChange={handleCountrySelect}
  />;

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {mfaCountryCodes.screen?.texts?.title}
      </h2>
      <div className="mt-4 space-y-2"></div>
      <div className="mb-4">
        <label
          htmlFor="code"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {mfaCountryCodes.screen?.texts?.selectCountryText ?? 'Select country code'}
        </label>
        <PhoneInput
          country={code}
          enableSearch={true}
          countryCodeEditable={false}
          disableCountryCode={false}
          onChange={handleCountrySelect}
        />
      </div>
      <button
        onClick={handleGoBack}
        className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
      >
        {mfaCountryCodes.screen?.texts?.goBackText ?? 'Go Back'}
      </button>
    </ScreenLayout>
  );
};

export default SMSCountryCodesView;
