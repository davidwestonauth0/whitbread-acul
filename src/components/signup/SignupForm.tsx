import React, { useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import { FloatLabelInput } from "../FloatLabelInput";

type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({ signupIdManager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    window.location.replace(
      "https://hotelzero.westondemos.co.uk/auth/login?screen_hint=signup&connection=email&login_hint=" +
        email
    );
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <Loader />
        </div>
      )}
      <div className="mb-4">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <FloatLabelInput
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              autoFocus
              label={signupIdManager.screen.texts.emailPlaceholder}
              required
              disabled={isLoading}
              ref={emailRef}
            />
          </div>

          {signupIdManager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge siteKey={signupIdManager.screen.captcha.siteKey} />
            </div>
          )}

          <GreenButton type="submit" disabled={isLoading}>
            {signupIdManager.screen.texts.buttonText}
          </GreenButton>
        </form>
      </div>
    </>
  );
};