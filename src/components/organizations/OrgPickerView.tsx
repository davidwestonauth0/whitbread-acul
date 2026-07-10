import React, { useEffect } from "react";
import WhiteButton from '../WhiteButton';
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";

type OrgPickerViewProps = {
  orgPickerManager: any;
};

export const OrgPickerView: React.FC<OrgPickerViewProps> = ({ orgPickerManager }) => {
  const texts = orgPickerManager.screen.texts;
  const state = orgPickerManager.transaction.state as string;
  const orgs: any[] = orgPickerManager.user.organizations ?? [];

  useEffect(() => {
    if (orgPickerManager.untrustedData?.authorizationParams?.['ext-skipOrg']) {
      orgPickerManager.skipOrganizationSelection({ state });
    }
  }, []);

  const handleContinue = (organizationId: string) => {
    orgPickerManager.selectOrganization({ organization: organizationId, state });
  };

  const handleSkip = () => {
    orgPickerManager.skipOrganizationSelection({ state });
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {texts?.title ?? 'Choose an account'}
      </h1>
      <p className="text-gray-600 mb-6">
        {texts?.description ?? 'Select the organisation you want to sign in with'}
      </p>

      <ErrorMessageNew
        title={texts?.errorText ?? "Can't sign you in"}
        errors={orgPickerManager.transaction.errors}
      />

      <div className="space-y-2 mb-6">
        {orgs.map((org: any) => (
          <button
            key={org.organizationId}
            type="button"
            onClick={() => handleContinue(org.organizationId ?? '')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 bg-white hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary-light)] transition-colors text-left group"
          >
            {org.branding?.logoUrl ? (
              <img
                src={org.branding.logoUrl}
                alt={org.displayName ?? org.organizationName ?? ''}
                className="h-8 w-8 rounded object-contain flex-shrink-0"
              />
            ) : (
              <div
                className="h-8 w-8 rounded flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
                style={{ background: 'var(--brand-primary)' }}
              >
                {(org.displayName ?? org.organizationName ?? '?')[0].toUpperCase()}
              </div>
            )}
            <span className="text-sm font-medium text-gray-900 group-hover:text-[var(--brand-primary)]">
              {org.displayName ?? org.organizationName ?? org.organizationId}
            </span>
            <svg className="ml-auto w-4 h-4 text-gray-400 group-hover:text-[var(--brand-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>

      <div className="relative flex items-center mb-4">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">
          {texts?.separatorText ?? 'or'}
        </span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <WhiteButton onClick={handleSkip}>
        {texts?.skipActionText ?? 'Continue with personal account'}
      </WhiteButton>
    </ScreenLayout>
  );
};
