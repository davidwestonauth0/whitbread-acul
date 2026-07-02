// components/LoginView.tsx
import React, { useState } from "react";
import { LoginEmailPasswordlessForm } from "./LoginEmailPasswordlessForm";
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from "../ErrorMessageNew";
import { HelpSlideOut } from './HelpSlideOut';
import { ScreenLayout } from "../ScreenLayout";


type LoginEmailPasswordlessViewProps = {
  loginPasswordlessEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};



export const LoginEmailPasswordlessView: React.FC<
  LoginEmailPasswordlessViewProps
> = ({ loginPasswordlessEmailManager }) => {
      const [isHelpOpen, setIsHelpOpen] = useState(false);
  const handleResendHelp = () => {
    // Logic to trigger resend via manager if needed
    loginPasswordlessEmailManager.resendCode();
  };
      return (
  <ScreenLayout>
        <HelpSlideOut
          isOpen={isHelpOpen}
          onClose={() => setIsHelpOpen(false)}
          onResend={handleResendHelp}
        />
            <h2 className="text-xl text-center font-bold mb-6">{loginPasswordlessEmailManager.screen.texts?.title ?? 'Sign In'}</h2>
            <div className="w-full p-4 max-w-md bg-gray-100 mb-2">

              <p>
                {loginPasswordlessEmailManager.screen.texts?.codeSentText ?? "We've sent a one time passcode to"} <b>{loginPasswordlessEmailManager.screen.data.username}</b>.
                            <button
                              onClick={() => setIsHelpOpen(true)}
                              className="underline hover:text-black"
                            >
                              {loginPasswordlessEmailManager.screen.texts?.noCodeText ?? "Didn't receive a code?"}
                            </button>
              </p>
              <div className="mt-4 space-y-2"></div>
              <p>
                {loginPasswordlessEmailManager.screen.texts?.checkInboxText ?? 'Please check your inbox and'}{" "}
                <b>{loginPasswordlessEmailManager.screen.texts?.enterCodeText ?? 'enter the code within 30 minutes.'}</b>
              </p>
            </div>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessageNew
              title="Could not verify you" errors={loginPasswordlessEmailManager.transaction.errors}
            />
            <LoginEmailPasswordlessForm
              loginPasswordlessEmailManager={loginPasswordlessEmailManager}
            />
  </ScreenLayout>
  );
};
