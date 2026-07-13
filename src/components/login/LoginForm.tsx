import React, { useRef, useState } from "react";
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import {FloatLabelInput} from "../FloatLabelInput";

type Props = {
  manager: any;
  prefillEmail?: string;
};

export const LoginForm: React.FC<Props> = ({ manager, prefillEmail }) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const username = userNameRef.current?.value ?? "";

    var captcha = "";
    if (manager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    manager.login({
      username,
      captcha: manager.screen.isCaptchaAvailable ? captcha : "",
    });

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
              label={manager.screen.texts.emailPlaceholder}
              className="w-full px-3 py-2 border border-black-300 rounded-md focus:outline-none"
              required
              autoFocus
              disabled={isLoading}
              defaultValue={prefillEmail}
              ref={userNameRef}
            />
          </div>

          {manager.screen.isCaptchaAvailable && (
            <div className="mb-4">
              <AuthChallenge siteKey={manager.screen.captcha.siteKey} />
            </div>
          )}

          <GreenButton
            type="submit"
            disabled={isLoading}
          >
            {manager.screen.texts.buttonText}
          </GreenButton>
        </form>
      </div>
    </>
  );
};
