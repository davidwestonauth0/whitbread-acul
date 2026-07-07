import React, { useEffect, useState } from "react";
import { SignupForm } from "./SignupForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import { BenefitsSlideOut } from "./BenefitsSlideOut";

type SignupViewProps = {
  signupIdManager: any;
};

export const SignupView: React.FC<SignupViewProps> = ({ signupIdManager }) => {
  const [isBenefitsOpen, setIsBenefitsOpen] = useState(false);

  const handleSocialLogin = (connectionName: string) => {
    signupIdManager.federatedSignup({ connection: connectionName });
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("email_override")) {
      signupIdManager.signup({ email: urlParams.get("email_override"), captcha: "" });
    }
  }, []);

  const org = signupIdManager.organization;
  const orgName = org?.displayName ?? org?.name;
  const logoUrl = org?.branding?.logoUrl;
  const inviter = signupIdManager.screen.data?.inviter;
  const isOrgInvite = !!orgName;

  return (
    <>
      <BenefitsSlideOut isOpen={isBenefitsOpen} onClose={() => setIsBenefitsOpen(false)} />
      <ScreenLayout>
        {logoUrl && (
          <img src={logoUrl} alt={orgName ?? ""} className="h-10 w-auto mb-4" />
        )}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {isOrgInvite ? {signupIdManager.screen.texts?.invitationTitle ?? "You've been invited"} : (signupIdManager.screen.texts?.title ?? 'Create your account')}
        </h1>
        {isOrgInvite ? (
          <>
            <p className="text-gray-600 mb-1">
              {signupIdManager.screen.texts?.invitationSubtitle ?? 'to join'}{' '}
              <span className="font-semibold">{orgName}</span>
            </p>
            {inviter && (
              <p className="text-sm text-gray-500 mb-6">
                {signupIdManager.screen.texts?.invitedByText ?? 'Invited by'} {inviter}
              </p>
            )}
            {!inviter && <div className="mb-6" />}
          </>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {signupIdManager.screen.texts?.description ?? 'Create an account for free today and enjoy'}{" "}
              <button
                type="button"
                onClick={() => setIsBenefitsOpen(true)}
                className="text-[#00798E] font-semibold underline hover:no-underline bg-transparent border-none p-0 cursor-pointer"
              >
                the benefits!
              </button>
            </p>
            <p className="text-sm text-gray-600 mb-6">
              {signupIdManager.screen.texts?.footerText ?? 'Already have an account?'}{" "}
              <a href={signupIdManager.screen.links?.login} className="text-[#00798E] font-semibold hover:underline">
                {signupIdManager.screen.texts?.loginActionLinkText ?? 'Sign in'}
              </a>
            </p>
          </>
        )}

        <ErrorMessageNew title="Could not create your account" errors={signupIdManager.transaction.errors} />

        <SignupForm signupIdManager={signupIdManager} />

        {signupIdManager.transaction.alternateConnections?.length > 0 && (
          <div className="mt-6">
            <div className="relative flex items-center my-4">
              <div className="flex-1 border-t border-gray-300" />
              <span className="px-3 text-sm text-gray-500 bg-white">{signupIdManager.screen.texts?.separatorText ?? 'Or continue with'}</span>
              <div className="flex-1 border-t border-gray-300" />
            </div>
            <div className="space-y-2">
              {signupIdManager.transaction.alternateConnections.map((connection: any) => (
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
    </>
  );
};
