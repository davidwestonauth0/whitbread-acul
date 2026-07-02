// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import GreenButton from "../../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../../FloatLabelInput"; // Assuming you have this
import { ScreenLayout } from "../../ScreenLayout";

type OTPEnrollCodeViewProps = {
  otpEnrollCodeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const OTPEnrollCodeView: React.FC<OTPEnrollCodeViewProps> = ({
  otpEnrollCodeManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    otpEnrollCodeManager.continue({ code });
  };

  const handleTryAnotherMethod = async () => {
    await otpEnrollCodeManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {otpEnrollCodeManager.screen.texts.title}
      </h2>
      <p>{otpEnrollCodeManager.screen.texts.description}</p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={otpEnrollCodeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <FloatLabelInput
            type="code"
            id="code"
            label={otpEnrollCodeManager.screen.texts.placeholder}
            autoFocus
            className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
            required
            ref={codeRef}
          />
        </div>
        <GreenButton
          type="submit"
        >
          {otpEnrollCodeManager.screen.texts.buttonText}
        </GreenButton>
      </form>
      <div className="mt-4 space-y-2"></div>
      <div>
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack text-sm font-bold text-left hover:underline"
          href="#"
        >
          {otpEnrollCodeManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
