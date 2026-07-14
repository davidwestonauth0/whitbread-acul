import React from 'react';
import { SignupPasswordForm } from './SignupPasswordForm';
import { ErrorMessageNew } from '../ErrorMessageNew';
import { ScreenLayout } from '../ScreenLayout';

type SignupPasswordViewProps = {
  signupPasswordManager: any;
};

export const SignupPasswordView: React.FC<SignupPasswordViewProps> = ({ signupPasswordManager }) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await signupPasswordManager.federatedLogin({ connection });
    } catch (error) {
      console.error("Social login failed:", error);
    }
  };

  return (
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

      {signupPasswordManager.transaction.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">
              {signupPasswordManager.screen.texts?.separatorText ?? 'Or continue with'}
            </span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {signupPasswordManager.transaction.alternateConnections.map((connection: any) => (
              <button
                key={connection.name}
                onClick={() => handleSocialLogin(connection.name)}
                className="w-full bg-white border border-gray-300 rounded-full py-3 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {connection.options?.displayName ?? connection.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </ScreenLayout>
  );
};
