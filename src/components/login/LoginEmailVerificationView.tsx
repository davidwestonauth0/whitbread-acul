import React, { useRef, useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { FloatLabelInput } from '../FloatLabelInput';
import GreenButton from '../GreenButton';
import Loader from '../Loader';

type LoginEmailVerificationViewProps = { manager: any };

export const LoginEmailVerificationView: React.FC<LoginEmailVerificationViewProps> = ({ manager }) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const code = codeRef.current?.value ?? '';
    try {
      await manager.continueWithCode({ code });
    } catch {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await manager.resendCode({});
    } catch {}
    setIsLoading(false);
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Check your email'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? "We've sent a verification code to your email address. Enter it below to continue."}
      </p>
      <ErrorMessageNew errors={manager.transaction?.errors} />
      {isLoading && <div className="flex justify-center my-4"><Loader /></div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <FloatLabelInput
          type="text"
          id="code"
          label={manager.screen?.texts?.placeholder ?? 'Verification code'}
          autoFocus
          required
          disabled={isLoading}
          ref={codeRef}
        />
        <GreenButton type="submit" disabled={isLoading}>
          {manager.screen?.texts?.buttonText ?? 'Verify'}
        </GreenButton>
      </form>
      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={isLoading}
          className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
        >
          {manager.screen?.texts?.resendActionText ?? "Resend code"}
        </button>
      </div>
    </ScreenLayout>
  );
};
