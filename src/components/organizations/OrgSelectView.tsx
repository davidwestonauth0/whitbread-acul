import React, { useRef } from 'react';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';
import GreenButton from '../GreenButton';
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
        {manager.screen.texts?.title ?? 'Enter your organization'}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen.texts?.description ?? 'Enter your organization name to continue'}
      </p>

      <ErrorMessageNew
        title={manager.screen.texts?.errorText ?? 'An error occurred'}
        errors={manager.transaction.errors}
      />

      <form onSubmit={handleSubmit}>
        <FloatLabelInput
          type="text"
          id="org"
          label={manager.screen.texts?.orgNameLabel ?? 'Organization name'}
          ref={orgRef}
          autoFocus
          required
        />
        <GreenButton type="submit">
          {manager.screen.texts?.buttonText ?? 'Continue'}
        </GreenButton>
      </form>

      {manager.screen.links?.personal && (
        <div className="mt-4 text-center">
          <a
            href={manager.screen.links.personal}
            className="text-sm font-semibold hover:underline"
            style={{ color: 'var(--brand-primary)' }}
          >
            {manager.screen.texts?.skipActionText ?? 'Continue with personal account'}
          </a>
        </div>
      )}
    </ScreenLayout>
  );
};
