import React, { useEffect, useRef, useState } from "react";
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

  const org = signupIdManager.organization;
  const isOrgInvite = !!(org?.displayName ?? org?.name);

  const [{ prefillEmail, shouldAutoSubmit }] = useState(() => {
    if (isOrgInvite) return {
      prefillEmail: signupIdManager.untrustedData.submittedFormData?.email as string | undefined,
      shouldAutoSubmit: false,
    };
    const stored = sessionStorage.getItem('org_select_email') ?? '';
    if (stored) sessionStorage.removeItem('org_select_email');
    return {
      prefillEmail: (stored || signupIdManager.untrustedData.submittedFormData?.email) as string | undefined,
      shouldAutoSubmit: !!stored,
    };
  });

  useEffect(() => {
    if (shouldAutoSubmit && !signupIdManager.screen.isCaptchaAvailable) {
      setIsLoading(true);
      signupIdManager.signup({ email: prefillEmail ?? "", captcha: "" });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = (isOrgInvite ? prefillEmail : emailRef.current?.value) ?? "";
    let captcha = "";
    if (signupIdManager.screen.isCaptchaAvailable) {
      captcha = (document.getElementById("captcha") as HTMLInputElement).value;
    }
    signupIdManager.signup({
      email,
      captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : "",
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
          autoFocus={!isOrgInvite}
          label={signupIdManager.screen.texts.emailPlaceholder}
          required
          disabled={isLoading || isOrgInvite}
          readOnly={isOrgInvite}
          defaultValue={prefillEmail}
          ref={emailRef}
        />

        {signupIdManager.screen.isCaptchaAvailable && (
          <div className="mb-4">
            <AuthChallenge siteKey={signupIdManager.screen.captcha.siteKey} />
          </div>
        )}

        <GreenButton type="submit" disabled={isLoading}>
          {signupIdManager.screen.texts.buttonText}
        </GreenButton>
      </form>
    </>
  );
};