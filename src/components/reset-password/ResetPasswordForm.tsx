import React, { useRef, useEffect, useState } from 'react';
import AuthChallenge from "../AuthChallenge";
import Loader from "../Loader";
import GreenButton from "../GreenButton"; // Assuming you have this
import {FloatLabelInput} from "../FloatLabelInput"; // Assuming you have this
import { PasswordPolicyRules } from "../PasswordPolicyRules";
import { evaluatePasswordPolicy } from "../../lib/passwordPolicy";

type ResetPasswordFormProps = {
  resetPasswordManager: any;
};

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  resetPasswordManager
}) => {
  const passwordRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
    const [password, setPassword] = useState("")
      const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const validation = password
    ? evaluatePasswordPolicy(
        password,
        resetPasswordManager.transaction.passwordPolicy,
        resetPasswordManager.transaction.passwordComplexityPolicy,
      )
    : null;
  const isValidPassword = validation?.isValid ?? false;

      useEffect(() => {
            setIsLoading(false);
      }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)
    const resetPassword = passwordRef.current?.value ?? "";
    var captcha = "";
    if (resetPasswordManager.screen.isCaptchaAvailable) {
        captcha = (document.getElementById('captcha') as HTMLInputElement).value
    }
    if (isValidPassword) {
        resetPasswordManager.resetPassword({'password-reset': resetPassword, 're-enter-password': resetPassword, captcha: resetPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
    }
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
            <div className="relative">
              <FloatLabelInput
                type={isPasswordVisible ? "text" : "password"}
                id="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 focus:border-gray-500 pr-16"
                placeholder="Enter your password"
                required
                label="New Password"
                autoFocus
                autoComplete="new-password"
                ref={passwordRef}
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-xs font-bold text-gray-600 border-l border-gray-300 bg-gray-50 rounded-r-md hover:bg-gray-100"
              >
                {isPasswordVisible ? 'HIDE' : 'SHOW'}
              </button>
            </div>
          </div>

        <PasswordPolicyRules
          policy={resetPasswordManager.transaction.passwordPolicy}
          complexityPolicy={resetPasswordManager.transaction.passwordComplexityPolicy}
          validation={validation}
        />

      {resetPasswordManager.screen.isCaptchaAvailable && (
        <div className="mb-4">
          <AuthChallenge
            siteKey={resetPasswordManager.screen.captcha.siteKey}
          />
        </div>
      )}

      <GreenButton
        type="submit"
        disabled={isLoading || !isValidPassword}
      >
        Set New Password
      </GreenButton>
      </form>
    </div>
    </>
  );
};