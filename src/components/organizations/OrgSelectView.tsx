import React, { useRef } from 'react';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';
import { FloatLabelInput } from '../FloatLabelInput';

type OrgSelectViewProps = {
  manager: any;
};

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({ manager }) => {
  const orgRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const org = orgRef.current?.value ?? "";
    manager.continueWithOrganizationName({ organizationName: org });
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts?.title ?? 'Welcome'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen.texts?.description ?? 'Log in to Okta to continue to hotel-zero-b2b.'}
      </p>

      <ErrorMessageNew
        title={manager.screen.texts?.errorText ?? 'An error occurred'}
        errors={manager.transaction.errors}
      />

      <form onSubmit={handleSubmit}>
        <FloatLabelInput
          type="email"
          id="org"
          label={manager.screen.texts?.emailPlaceholder ?? 'Email address'}
          ref={orgRef}
          autoFocus
          required
        />
        <GreenButton type="submit">
          {manager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>

      <div className="relative flex items-center my-6">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">
          {manager.screen.texts?.signupFooterText ?? 'New customers'}
        </span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <a href="https://b2b.hotelzero.westondemos.co.uk/auth/register">
        <WhiteButton>
          {manager.screen.texts?.signupActionLinkText ?? 'Sign up'}
        </WhiteButton>
      </a>

      <div className="mt-4 text-center">
        <a
          href="https://hotelzero.westondemos.co.uk/auth/login"
          className="text-sm font-semibold hover:underline"
          style={{ color: 'var(--brand-primary)' }}
        >
          {manager.screen.texts?.skipActionText ?? 'Continue with personal account'}
        </a>
      </div>
    </ScreenLayout>
  );
};
