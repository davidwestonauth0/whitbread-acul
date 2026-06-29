import React, { useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';
import AuthChallenge from '../AuthChallenge';

type InterstitialCaptchaViewProps = { manager: any };

export const InterstitialCaptchaView: React.FC<InterstitialCaptchaViewProps> = ({ manager }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const captcha = (document.getElementById('captcha') as HTMLInputElement)?.value ?? '';
    try {
      await manager.submitCaptcha({ captcha });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Verify you are human'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? 'Please complete the security check below to continue.'}
      </p>
      <ErrorMessageNew errors={manager.transaction?.errors} />
      <form onSubmit={handleSubmit} className="space-y-4">
        {manager.screen?.captcha?.siteKey && (
          <AuthChallenge siteKey={manager.screen.captcha.siteKey} />
        )}
        <GreenButton type="submit" disabled={isLoading}>
          {manager.screen?.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>
    </ScreenLayout>
  );
};
