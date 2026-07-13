import React, { useEffect, useRef, useState } from 'react';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';
import WhiteButton from '../WhiteButton';
import { FloatLabelInput } from '../FloatLabelInput';
import Loader from '../Loader';
import { isB2BClient } from '../../config/brands';

type OrgSelectViewProps = {
  manager: any;
};

export const OrgSelectView: React.FC<OrgSelectViewProps> = ({ manager }) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const orgNameRef = useRef<HTMLInputElement>(null);
  const b2b = isB2BClient();

  const hasErrors = (manager.transaction.errors?.length ?? 0) > 0;
  const shouldAutoSkip = !b2b && hasErrors;

  const [isAutoSkipping] = useState(shouldAutoSkip);

  const discoveryModes: string[] = manager.screen.data?.organization_discovery ?? ['EMAIL'];
  const showEmail = discoveryModes.includes('EMAIL');
  const showOrgName = discoveryModes.includes('ORGANIZATION_NAME');

  const handleSkip = () => {
    const submittedEmail: string = manager.untrustedData?.submittedFormData?.organizationName ?? '';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = window.location.href;

    const append = (name: string, value: string) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    };

    append('state', manager.transaction.state);
    append('organizationSkipped', 'true');
    if (submittedEmail) append('login_hint', submittedEmail);

    document.body.appendChild(form);
    form.submit();
  };

  useEffect(() => {
    if (shouldAutoSkip) {
      handleSkip();
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = (showEmail ? emailRef.current?.value : orgNameRef.current?.value) ?? "";
    manager.continueWithOrganizationName({ organizationName: value });
  };

  if (isAutoSkipping) {
    return (
      <ScreenLayout>
        <div className="flex justify-center py-12">
          <Loader />
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen.texts?.title ?? 'Welcome'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen.texts?.description ?? 'Log in to Okta to continue to hotel-zero-b2b.'}
      </p>

      {b2b && (
        <ErrorMessageNew
          title={manager.screen.texts?.errorText ?? 'An error occurred'}
          errors={manager.transaction.errors}
        />
      )}

      <form onSubmit={handleSubmit}>
        {showEmail && (
          <FloatLabelInput
            type="email"
            id="email"
            label={manager.screen.texts?.emailPlaceholder ?? 'Email address'}
            ref={emailRef}
            autoFocus={showEmail}
            required
          />
        )}
        {showOrgName && (
          <FloatLabelInput
            type="text"
            id="org"
            label={manager.screen.texts?.orgNameLabel ?? 'Organization name'}
            ref={orgNameRef}
            autoFocus={!showEmail && showOrgName}
            required
          />
        )}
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

      <a href={b2b ? 'https://b2b.hotelzero.westondemos.co.uk/auth/register' : 'https://hotelzero.westondemos.co.uk/auth/register'}>
        <WhiteButton>
          {manager.screen.texts?.signupActionLinkText ?? 'Sign up'}
        </WhiteButton>
      </a>

      {b2b && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={handleSkip}
            className="text-sm font-semibold hover:underline"
            style={{ color: 'var(--brand-primary)' }}
          >
            {manager.screen.texts?.skipActionText ?? 'Continue with personal account'}
          </button>
        </div>
      )}
    </ScreenLayout>
  );
};
