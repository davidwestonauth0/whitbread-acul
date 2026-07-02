import React, { useEffect } from "react";
import { LoginForm } from "./LoginForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import WhiteButton from "../WhiteButton";

type LoginViewProps = {
  loginIdManager: any;
};

export const LoginView: React.FC<LoginViewProps> = ({ loginIdManager }) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await loginIdManager.federatedLogin({ connection });
    } catch (error) {
      console.error("Social login failed:", error);
    }
  };

  useEffect(() => {
    loginIdManager.registerPasskeyAutofill("email");
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("email_override")) {
      loginIdManager.login({ username: urlParams.get("email_override"), captcha: "" });
    } else if (localStorage.getItem("sendOtp")) {
      loginIdManager.login({ username: localStorage.getItem("sendOtp"), captcha: "" });
    }
  }, []);

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        {loginIdManager.screen.texts.title}
      </h1>
      <p className="text-gray-600 mb-6">{loginIdManager.screen.texts?.description ?? 'Existing customers'}</p>

      <ErrorMessageNew title="Trouble logging in?" errors={loginIdManager.transaction.errors} />

      <LoginForm loginIdManager={loginIdManager} />

      <div className="relative flex items-center my-6">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">{loginIdManager.screen.texts?.newCustomersSeparatorText ?? 'New customers'}</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <a href="https://hotelzero.westondemos.co.uk/auth/login?screen_hint=signup">
        <WhiteButton>
          {loginIdManager.screen.texts.signupActionLinkText}
        </WhiteButton>
      </a>

      {loginIdManager.transaction.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">{loginIdManager.screen.texts?.separatorText ?? 'Or continue with'}</span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {loginIdManager.transaction.alternateConnections.map((connection: any) => (
              <button
                key={connection.name}
                onClick={() => handleSocialLogin(connection.name)}
                className="w-full bg-white border border-gray-300 rounded-full py-3 px-6 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                {connection.options.displayName}
              </button>
            ))}
          </div>
        </div>
      )}
    </ScreenLayout>
  );
};
