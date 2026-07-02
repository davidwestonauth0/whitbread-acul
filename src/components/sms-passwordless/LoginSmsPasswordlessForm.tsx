import React, { useRef } from 'react';
import { FloatLabelInput } from "../FloatLabelInput";
import GreenButton from "../GreenButton";

type LoginSmsPasswordlessFormProps = {
  onContinue: (username: string, otp: string, captcha: string) => void;
  onResend: () => void;
  isCaptchaAvailable: boolean;
  username: string;
  editLink: string;
  captchaImage?: string;
};

export const LoginSmsPasswordlessForm: React.FC<LoginSmsPasswordlessFormProps> = ({
  onContinue,
  onResend,
  editLink,
  username,
  isCaptchaAvailable,
  captchaImage
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
    const username = usernameRef.current?.value ?? "";
    const code = codeRef.current?.value ?? "";
    const captcha = captchaRef.current?.value ?? "";
    onContinue(username, code, captcha);
  };

  return (
    <div className="mb-4">
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <FloatLabelInput
          type="phone"
          id="phone"
          label="Enter your phone"
          defaultValue={username}
          ref={usernameRef}
          required
          readOnly
          disabled={true}
        />
        <a
            href={editLink}
            className="text-[#00798E] hover:underline"
        >
            Edit
        </a>
      </div>

      <div className="mb-4">
        <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
          Code
        </label>
        <FloatLabelInput
          type="text"
          id="code"
          label="Enter your code"
          ref={codeRef}
          required
        />
        <p>
          <button
            type="button"
            onClick={onResend}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            Resend
          </button>
        </p>
      </div>
      {isCaptchaAvailable && (
        <div className="mb-4 p-4 bg-gray-200 rounded-md flex items-center justify-center">
          <img src={captchaImage} alt="Captcha" />
          <input
            type="text"
            id="captcha"
            ref={captchaRef}
            placeholder="Enter the captcha"
          />
        </div>
      )}

      <GreenButton onClick={handleSubmit}>
        Continue
      </GreenButton>
    </div>
  );
};
