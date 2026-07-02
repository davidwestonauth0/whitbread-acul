import React, { useRef, useState, useEffect } from 'react';
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../FloatLabelInput"; // Assuming you have this

type SignupFormProps = {
  signupIdManager: any;
};

export const SignupForm: React.FC<SignupFormProps> = ({
  signupIdManager,
}) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

    // useEffect(() => {
    //     const email = signupIdManager.untrustedData.authorizationParams?.login_hint
    //         ?? signupIdManager.untrustedData.submittedFormData?.email;
    //     if (email) {
    //                 var captcha = "";
    //                 if (signupIdManager.screen.isCaptchaAvailable) {
    //                     captcha = (document.getElementById('captcha') as HTMLInputElement).value
    //                 }
    //                 signupIdManager.signup({email, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
    //     } else {
    //         setIsLoading(false);
    //     }
    // }, []);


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
            <FloatLabelInput
              type="email"
              id="email"
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              autoFocus
              label={signupIdManager.screen.texts.emailPlaceholder}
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
          >
            {signupIdManager.screen.texts.buttonText}
          </GreenButton>
      </form>
    </div>
    </>
  );
};