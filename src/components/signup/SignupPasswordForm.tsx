import React, { useRef, useState } from 'react';
import AuthChallenge from "../AuthChallenge";
import PasswordChecklist from "react-password-checklist";
import Loader from "../Loader";
import GreenButton from "../GreenButton";
import { FloatLabelInput } from "../FloatLabelInput";

type SignupPasswordFormProps = {
  signupPasswordManager: any;
};

export const SignupPasswordForm: React.FC<SignupPasswordFormProps> = ({ signupPasswordManager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [password, setPassword] = useState("");
  const [isValidPassword, setIsValidPassword] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValidPassword) return;
    setIsLoading(true);
    const email = emailRef.current?.value ?? "";
    const pwd = passwordRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;
    let captcha = "";
    if (signupPasswordManager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    signupPasswordManager.signup({
      email,
      password: pwd,
      "ulp-remember-me": rememberDevice,
      captcha: signupPasswordManager.screen.isCaptchaAvailable ? captcha : "",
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
      <form onSubmit={handleSubmit}>
        <FloatLabelInput
          type="email"
          id="email"
          label={signupPasswordManager.screen.texts.emailPlaceholder}
          value={signupPasswordManager.screen.data.email}
          defaultValue={signupPasswordManager.screen.data.email}
          readOnly
          ref={emailRef}
        />
        {signupPasswordManager.screen.editIdentifierLink && (
          <div className="-mt-2 mb-4">
            <a
              href={signupPasswordManager.screen.editIdentifierLink}
              className="text-sm font-semibold hover:underline"
              style={{ color: 'var(--brand-primary)' }}
            >
              {signupPasswordManager.screen.texts?.editEmailText ?? 'Change email'}
            </a>
          </div>
        )}

        <div className="relative mb-4">
          <FloatLabelInput
            type={isPasswordVisible ? "text" : "password"}
            id="password"
            value={password}
            autoComplete="new-password"
            label={signupPasswordManager.screen.texts?.passwordPlaceholder ?? "Password"}
            onChange={e => setPassword(e.target.value)}
            autoFocus
            required
            disabled={isLoading}
            ref={passwordRef}
          />
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="absolute top-0 right-0 h-[calc(100%-1rem)] flex items-center px-4 text-xs font-bold text-gray-600 border-l border-gray-300 bg-gray-50 rounded-r-md hover:bg-gray-100"
          >
            {isPasswordVisible ? (signupPasswordManager.screen.texts?.hidePasswordText ?? "HIDE") : (signupPasswordManager.screen.texts?.showPasswordText ?? "SHOW")}
          </button>
        </div>

        <div className="mb-4">
          <PasswordChecklist
            rules={["minLength", "number", "lowercase", "capital"]}
            minLength={signupPasswordManager.transaction.passwordPolicy.minLength}
            value={password}
            onChange={(isValid) => setIsValidPassword(isValid)}
          />
        </div>

        {signupPasswordManager.screen.isCaptchaAvailable && (
          <div className="mb-4">
            <AuthChallenge siteKey={signupPasswordManager.screen.captcha.siteKey} />
          </div>
        )}

        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              id="rememberDevice"
              name="rememberDevice"
              type="checkbox"
              ref={rememberDeviceRef}
              disabled={isLoading}
              className="h-4 w-4 rounded border-gray-300"
            />
            {signupPasswordManager.screen.texts?.rememberMeText ?? "Stay logged in on this device?"}
          </label>
        </div>

        <div className="mb-4">
          <div className="flex items-start gap-2 text-sm text-gray-700">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              disabled={isLoading}
              className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-gray-300"
            />
            <label htmlFor="terms" className="cursor-pointer leading-relaxed">
              I have read, understood and agree to the{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/booking-terms-and-conditions.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                Privacy Policy
              </a>
              . Find out more about{" "}
              <a
                href="https://www.premierinn.com/gb/en/terms/privacy-policy.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#00798E] hover:underline"
              >
                how we use your data
              </a>
              .
            </label>
          </div>
        </div>

        <GreenButton type="submit" disabled={isLoading || !isValidPassword}>
          {signupPasswordManager.screen.texts.buttonText}
        </GreenButton>
      </form>
    </>
  );
};
