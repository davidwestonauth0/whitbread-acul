import React, { useRef, useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { FloatLabelInput } from '../FloatLabelInput';
import GreenButton from '../GreenButton';
import Loader from '../Loader';
import AuthChallenge from '../AuthChallenge';

type SignupCombinedViewProps = { manager: any };

export const SignupCombinedView: React.FC<SignupCombinedViewProps> = ({ manager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const email = emailRef.current?.value ?? '';
    let captcha = '';
    if (manager.screen?.isCaptchaAvailable) {
      captcha = (document.getElementById('captcha') as HTMLInputElement)?.value ?? '';
    }
    try {
      await manager.signup({ email, captcha });
    } catch {
      setIsLoading(false);
    }
  };

  const handleSocialSignup = async (connection: string) => {
    try {
      await manager.federatedSignup({ connection });
    } catch {
      console.error('Social signup failed');
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Create your account'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? 'Sign up for free to manage your bookings and access exclusive deals.'}
      </p>
      <ErrorMessageNew title="Could not create your account" errors={manager.transaction?.errors} />
      {isLoading && <div className="flex justify-center my-4"><Loader /></div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <FloatLabelInput
          type="email"
          id="email"
          label={manager.screen?.texts?.emailPlaceholder ?? 'Email address'}
          autoFocus
          required
          disabled={isLoading}
          ref={emailRef}
        />
        {manager.screen?.isCaptchaAvailable && (
          <AuthChallenge siteKey={manager.screen.captcha.siteKey} />
        )}
        <GreenButton type="submit" disabled={isLoading}>
          {manager.screen?.texts?.buttonText ?? 'Create account'}
        </GreenButton>
      </form>

      {manager.transaction?.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">{manager.screen?.texts?.separatorText ?? 'Or continue with'}</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {manager.transaction.alternateConnections.map((conn: any) => (
              <button
                key={conn.name}
                type="button"
                onClick={() => handleSocialSignup(conn.name)}
                className="w-full bg-white border border-gray-300 rounded-full py-3 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {conn.options?.displayName ?? conn.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-6 text-sm text-center text-gray-600">
        {manager.screen?.texts?.footerText ?? 'Already have an account?'}{' '}
        <a href={manager.screen?.links?.login} className="text-[#00798E] font-semibold hover:underline">
          {manager.screen?.texts?.loginActionLinkText ?? 'Sign in'}
        </a>
      </p>
    </ScreenLayout>
  );
};
