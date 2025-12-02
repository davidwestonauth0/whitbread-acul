// components/LoginView.tsx
import React, { useState } from "react";
import { LoginEmailPasswordlessForm } from "./LoginEmailPasswordlessForm";
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessageNew } from "../ErrorMessageNew";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";
import { HelpSlideOut } from './HelpSlideOut';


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
  <div>
        <HelpSlideOut
          isOpen={isHelpOpen}
          onClose={() => setIsHelpOpen(false)}
          onResend={handleResendHelp}
        />
    <TopBanner />
    <div className="flex min-h-screen bg-white-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex justify-center">
          <div className="w-full max-w-md">
            <div className="flex items-center">
              <a
                href="https://hotelzero.westondemos.co.uk/"
                className="text-black mr-4"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </a>
            </div>
            <h2 className="text-1xl  text-center font-bold mb-6">Sign In</h2>
            <div className="w-full p-4 max-w-md bg-gray-100 mb-2">

              <p>
                We've sent a one time passcode to <b>{loginPasswordlessEmailManager.screen.data.username}</b>.
                            <button
                              onClick={() => setIsHelpOpen(true)}
                              className="underline hover:text-black"
                            >
                              Didn’t receive a code?
                            </button>
              </p>
              <div className="mt-4 space-y-2"></div>
              <p>
                Please check your inbox and{" "}
                <b>enter the code within 30 minutes.</b>
              </p>
            </div>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessageNew
              title="Could not verify you" errors={loginPasswordlessEmailManager.transaction.errors}
            />
            <LoginEmailPasswordlessForm
              loginPasswordlessEmailManager={loginPasswordlessEmailManager}
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};
