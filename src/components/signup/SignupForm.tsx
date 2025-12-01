import React, { useRef, useState, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton"; // Assuming you have this


type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({
  signupIdManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        if (signupIdManager.untrustedData.authorizationParams.login_hint) {
                    var email = signupIdManager.untrustedData.authorizationParams.login_hint;
                    var captcha = "";
                    if (signupIdManager.screen.isCaptchaAvailable) {
                        captcha = (document.getElementById('captcha') as HTMLInputElement).value
                    }
                    signupIdManager.signup({email, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
        } else {
            setIsLoading(false);
        }
    }, []);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";

//         var captcha = "";
//         if (signupIdManager.screen.isCaptchaAvailable) {
//             captcha = (document.getElementById('captcha') as HTMLInputElement).value
//         }
//         signupIdManager.signup({email, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
    window.location.replace("https://hotelzero.westondemos.co.uk/auth/login?screen_hint=signup&connection=email&login_hint="+email);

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
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              {signupIdManager.screen.texts.emailPlaceholder}
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              autoFocus
              required
              ref={emailRef}
            />
          </div>


          {signupIdManager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge
                siteKey={signupIdManager.screen.captcha.siteKey}
              />
            </div>
          )}

          <GreenButton
            type="submit"
            className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
          >
            {signupIdManager.screen.texts.buttonText}
          </GreenButton>
      </form>
    </div>
    </>
  );
};