import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';

type AcceptInviteViewProps = {
  manager: any;
};

export const AcceptInviteView: React.FC<AcceptInviteViewProps> = ({
  manager,
}) => {
  const org = manager.organization;
  const screenData = manager.screen.data;
  const orgName = org?.displayName ?? org?.name;
  const logoUrl = org?.branding?.logoUrl;
  const inviter = screenData?.inviter;
  const email = screenData?.email;

  return (
    <ScreenLayout showBack={false}>
      {logoUrl && (
        <img src={logoUrl} alt={orgName ?? ''} className="h-12 w-auto mb-6" />
      )}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {manager.screen?.texts?.title ?? "You've been invited"}
      </h1>
      {orgName && (
        <p className="text-gray-600 mb-1">
          {manager.screen?.texts?.invitationSubtitle ?? 'to join'}{' '}
          <span className="font-semibold">{orgName}</span>
        </p>
      )}
      {inviter && (
        <p className="text-sm text-gray-500 mb-6">
          {manager.screen?.texts?.invitedByText ?? 'Invited by'} {inviter}
        </p>
      )}
      {email && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-6 text-sm text-gray-700">
          {email}
        </div>
      )}
      <ErrorMessageNew
        title={manager.screen?.texts?.errorText ?? 'Could not accept invitation'}
        errors={manager.transaction.errors}
      />
      <GreenButton type="button" onClick={() => manager.acceptInvitation()}>
        {manager.screen.texts?.buttonText ?? 'Accept invitation'}
      </GreenButton>
    </ScreenLayout>
  );
};