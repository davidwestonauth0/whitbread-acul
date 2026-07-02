import React from 'react';
import { ScreenLayout } from '../ScreenLayout';
import { ErrorMessageNew } from '../ErrorMessageNew';
import GreenButton from '../GreenButton';

type AcceptInviteViewProps = {
  acceptInviteManager: any;
  onContinue: () => void;
};

export const AcceptInviteView: React.FC<AcceptInviteViewProps> = ({
  acceptInviteManager,
  onContinue,
}) => {
  const org = acceptInviteManager.organization;
  const screenData = acceptInviteManager.screen.data;
  const orgName = org?.displayName ?? org?.name;
  const logoUrl = org?.branding?.logoUrl;
  const inviter = screenData?.inviter;
  const email = screenData?.email;

  return (
    <ScreenLayout showBack={false}>
      {logoUrl && (
        <img src={logoUrl} alt={orgName ?? ''} className="h-12 w-auto mb-6" />
      )}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">You've been invited</h1>
      {orgName && (
        <p className="text-gray-600 mb-1">
          to join <span className="font-semibold">{orgName}</span>
        </p>
      )}
      {inviter && (
        <p className="text-sm text-gray-500 mb-6">Invited by {inviter}</p>
      )}
      {email && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 mb-6 text-sm text-gray-700">
          {email}
        </div>
      )}
      <ErrorMessageNew title="Could not accept invitation" errors={acceptInviteManager.transaction.errors} />
      <GreenButton type="button" onClick={onContinue}>
        {acceptInviteManager.screen.texts?.buttonText ?? 'Accept invitation'}
      </GreenButton>
    </ScreenLayout>
  );
};