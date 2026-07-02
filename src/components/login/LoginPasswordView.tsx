import React from "react";
import { LoginPasswordForm } from "./LoginPasswordForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import WhiteButton from "../WhiteButton";

type LoginPasswordViewProps = {
  loginPasswordManager: any;
};

export const LoginPasswordView: React.FC<LoginPasswordViewProps> = ({ loginPasswordManager }) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await loginPasswordManager.federatedLogin({ connection });
    } catch (error) {
      console.error("Social login failed:", error);
    }
  };

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        {loginPasswordManager.screen.texts.title}
      </h1>
      <p className="text-gray-600 mb-6">{loginPasswordManager.screen.texts?.description ?? 'Existing customers'}</p>

      <ErrorMessageNew title="Trouble logging in?" errors={loginPasswordManager.transaction.errors} />

      <LoginPasswordForm loginPasswordManager={loginPasswordManager} />

      <div className="relative flex items-center my-6">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">{loginPasswordManager.screen.texts?.signupFooterText ?? 'New customers'}</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <a href="https://hotelzero.westondemos.co.uk/auth/login?screen_hint=signup">
        <WhiteButton>
          {loginPasswordManager.screen.texts?.signupActionLinkText ?? 'Sign up'}
        </WhiteButton>
      </a>

      {loginPasswordManager.transaction.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">
              {loginPasswordManager.screen.texts.separatorText ?? 'Or continue with'}
            </span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {loginPasswordManager.transaction.alternateConnections.map((connection: any) => (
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
