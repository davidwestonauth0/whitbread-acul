// components/LoginView.tsx
import React, { useEffect, useState } from "react";
import { SignupForm } from "./SignupForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";
import { BenefitsSlideOut } from "./BenefitsSlideOut";

type SignupViewProps = {
  signupIdManager: any; // Replace 'any' with proper type from your auth0-acul-js library//
};

export const SignupView: React.FC<SignupViewProps> = ({
  signupIdManager,
}) => {

  const [isBenefitsOpen, setIsBenefitsOpen] = useState(false);
  const handleSocialLogin = (connectionName: string) => {
    signupIdManager.federatedSignup({ connection: connectionName });
  };

  useEffect(() => {
      const urlParams = new URLSearchParams(window.location.search);
   if (urlParams.get('email_override')) {
      signupIdManager.signup({email: urlParams.get('email_override'), captcha: ""})
    }
  }, []);

  return (
  <div>
        <BenefitsSlideOut
          isOpen={isBenefitsOpen}
          onClose={() => setIsBenefitsOpen(false)}
        />
  <TopBanner />
    <div className="flex min-h-screen bg-white-100">
      <WelcomeSection />
          <div className="w-full md:w-1/2 flex flex-col p-8">
            <div className="flex-grow flex justify-center">
              <div className="w-full max-w-md">
          <div className="flex items-center">
            <a href="https://hotelzero.westondemos.co.uk/" className="text-black mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </a>
          </div>
        <h2 className="text-1xl text-center font-bold mb-6">
          {signupIdManager.screen.texts.title}
        </h2>
                      <p className="text-sm text-[#484848] mb-6">
                        Create an account today! Did we mention it's free to join?{' '}
                        <button
                          type="button"
                          onClick={() => setIsBenefitsOpen(true)}
                          className="underline hover:text-black bg-transparent border-none p-0 cursor-pointer"
                        >
                          See the benefits!
                        </button>
                      </p>
                                  <div className="mt-4 space-y-2"></div>

                      <div style={{ textAlign : 'left' }}>
                                        <p>
                                        If you already have an account
                                        <a className="text-nextBlack hover:underline" href={signupIdManager.screen.links.login}
                                        > <u><b>login.</b></u></a> Otherwise signup below.
                                        <br/><br/>
                                        </p>
                    </div>
                <div className="mt-4 space-y-2"></div>
                <ErrorMessageNew title="Could not create your account" errors={signupIdManager.transaction.errors} />

                <SignupForm
                  signupIdManager={signupIdManager}
                />

                <div>


                  {signupIdManager.transaction.alternateConnections &&
                    signupIdManager.transaction.alternateConnections.length >
                      0 && (
                      <div className="mt-6">
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                          </div>
                          <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                              {signupIdManager.screen.texts.separatorText}
                            </span>
                          </div>
                        </div>

                        <div className="mt-6 grid gap-3">
                          {signupIdManager.transaction.alternateConnections.map(
                            (connection: any) => (
                              <button
                                key={connection.name}
                                onClick={() => handleSocialLogin(connection.name)}
                                className="w-full bg-white text-blue py-2 px-4 border border-gray-300 rounded-md transition duration-300"
                              >
                                {connection.options.displayName}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}
              </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
};
