import React, { useRef } from 'react';
import AuthChallenge from "../AuthChallenge";
import { GreenButton } from "../GreenButton";
import { FloatLabelInput } from "../../FloatLabelInput";

type LoginAndPasswordFormProps = {
  loginManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginAndPasswordForm: React.FC<LoginAndPasswordFormProps> = ({
  loginManager,
}) => {
  const userNameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const username = userNameRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";
    var captcha = "";
    if (loginManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    loginManager.login({username, password, captcha: loginManager.screen.isCaptchaAvailable ? captcha : ""})
  };

  return (
    <div className="mb-4">
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <p>{loginManager.screen.texts.description}</p>
        <FloatLabelInput
          type="email"
          id="email"
          label={loginManager.screen.texts.emailPlaceholder}
          ref={userNameRef}
          required
        />
      </div>

        <div className="mb-4">
          <FloatLabelInput
            type="password"
            id="password"
            label={loginManager.screen.texts.passwordPlaceholder}
            ref={passwordRef}
            required
            autoFocus
          />
        </div>

      {loginManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={loginManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <GreenButton type="submit">
        {loginManager.screen.texts.passwordPlaceholder}
      </GreenButton>
      </form>
    </div>
  );
};
