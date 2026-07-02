import React from 'react';
import { SignupPasswordForm } from './SignupPasswordForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type SignupPasswordViewProps = {
  signupPasswordManager: any;
};

export const SignupPasswordView: React.FC<SignupPasswordViewProps> = ({ signupPasswordManager }) => (
  <ScreenLayout>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">
      {signupPasswordManager.screen.texts.title}
    </h1>
    <p className="text-sm text-gray-600 mb-6">
      {signupPasswordManager.screen.texts?.footerText ?? 'Already have an account?'}{" "}
      <a
        href={signupPasswordManager.screen.links.login}
        className="text-[#00798E] font-semibold hover:underline"
      >
        {signupPasswordManager.screen.texts?.loginActionLinkText ?? 'Sign in'}
      </a>
    </p>

    {signupPasswordManager.screen.data?.inviter && (
      <p className="text-sm text-gray-600 mb-4">
        {signupPasswordManager.screen.texts.invitationDescription}
      </p>
    )}

    <ErrorMessageNew
      title={signupPasswordManager.screen.texts?.errorText ?? 'Could not create your account'}
      errors={signupPasswordManager.transaction.errors}
    />

    <SignupPasswordForm signupPasswordManager={signupPasswordManager} />
  </ScreenLayout>
);
