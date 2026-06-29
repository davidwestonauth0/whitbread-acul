import React, { useRef, useState } from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { FloatLabelInput } from '../FloatLabelInput';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';

type PhoneIdentifierEnrollmentViewProps = { manager: any };

export const PhoneIdentifierEnrollmentView: React.FC<PhoneIdentifierEnrollmentViewProps> = ({ manager }) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const phone = phoneRef.current?.value ?? '';
    try {
      await manager.continuePhoneEnrollment({ phone });
    } catch {
      setIsLoading(false);
    }
  };

  const handleBack = async () => {
    setIsLoading(true);
    try {
      await manager.returnToPrevious({});
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? 'Add your phone number'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen?.texts?.description ?? "We'll use this to verify your identity when you sign in."}
      </p>
      <ErrorMessageNew errors={manager.transaction?.errors} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <FloatLabelInput
          type="tel"
          id="phone"
          label={manager.screen?.texts?.placeholder ?? 'Phone number'}
          defaultValue={manager.screen?.data?.phone ?? ''}
          autoFocus
          required
          disabled={isLoading}
          ref={phoneRef}
        />
        <GreenButton type="submit" disabled={isLoading}>
          {manager.screen?.texts?.buttonText ?? 'Continue'}
        </GreenButton>
        <WhiteButton onClick={handleBack} disabled={isLoading} type="button">
          {manager.screen?.texts?.backButtonText ?? 'Back'}
        </WhiteButton>
      </form>
    </ScreenLayout>
  );
};
