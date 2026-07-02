import React, { useState } from "react";
import { LoginEmailPasswordlessForm } from "./LoginEmailPasswordlessForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { HelpSlideOut } from "./HelpSlideOut";
import { ScreenLayout } from "../ScreenLayout";

type LoginEmailPasswordlessViewProps = {
  loginPasswordlessEmailManager: any;
};

export const LoginEmailPasswordlessView: React.FC<LoginEmailPasswordlessViewProps> = ({
  loginPasswordlessEmailManager,
}) => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const texts = loginPasswordlessEmailManager.screen.texts;
  const username = loginPasswordlessEmailManager.screen.data.username;

  const handleResendHelp = () => {
    loginPasswordlessEmailManager.resendCode();
  };

  return (
    <ScreenLayout>
      <HelpSlideOut
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        onResend={handleResendHelp}
      />

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? "Verify your identity"}
      </h1>
      <p className="text-gray-600 mb-1">
        {texts?.codeSentText ?? "We've sent a one-time passcode to"}{" "}
        <span className="font-semibold text-gray-900">{username}</span>.
      </p>
      <p className="text-sm text-gray-500 mb-6">
        {texts?.checkInboxText ?? "Please check your inbox and enter the code within 30 minutes."}{" "}
        <button
          onClick={() => setIsHelpOpen(true)}
          className="text-[#00798E] font-semibold hover:underline bg-transparent border-none p-0 cursor-pointer"
        >
          {texts?.noCodeText ?? "Didn't receive a code?"}
        </button>
      </p>

      <ErrorMessageNew
        title={texts?.errorTitle ?? "Could not verify you"}
        errors={loginPasswordlessEmailManager.transaction.errors}
      />

      <LoginEmailPasswordlessForm
        loginPasswordlessEmailManager={loginPasswordlessEmailManager}
      />
    </ScreenLayout>
  );
};
