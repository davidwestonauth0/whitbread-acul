import React from "react";
import MfaCountryCodes from "@auth0/auth0-acul-js/mfa-country-codes";
import PhoneInput from "react-country-phone-input";
import { ScreenLayout } from "../../ScreenLayout";
import WhiteButton from "../../WhiteButton";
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
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {mfaCountryCodes.screen?.texts?.title}
      </h2>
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
      <WhiteButton onClick={handleGoBack}>
        {mfaCountryCodes.screen?.texts?.goBackText ?? 'Go Back'}
      </WhiteButton>
    </ScreenLayout>
  );
};

export default SMSCountryCodesView;
