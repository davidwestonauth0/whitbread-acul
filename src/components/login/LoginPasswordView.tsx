import React from "react";
import { LoginPasswordForm } from "./LoginPasswordForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import WhiteButton from "../WhiteButton";
import { B2B_CONNECTION, B2B_SIGNUP_URL, isB2BClient } from "../../config/brands";

type LoginPasswordViewProps = {
  loginPasswordManager: any;
};

function detectAccountMismatch(): { show: false } | { show: true; connectionIsB2B: boolean } {
  try {
    const ctx = (window as any).universal_login_context;
    const clientName: string = ctx?.client?.name ?? '';
    const connectionName: string = ctx?.transaction?.currentConnection.name ?? '';
    if (!connectionName) return { show: false };
    const clientIsB2B = clientName === B2B_CONNECTION;
    const connectionIsB2B = connectionName === B2B_CONNECTION;
    if (clientIsB2B === connectionIsB2B) return { show: false };
    return { show: true, connectionIsB2B };
  } catch {
    return { show: false };
  }
}

export const LoginPasswordView: React.FC<LoginPasswordViewProps> = ({ loginPasswordManager }) => {
  const mismatch = detectAccountMismatch();
  const signupHref = isB2BClient() ? B2B_SIGNUP_URL : (loginPasswordManager.screen.signupLink ?? undefined);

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

      {mismatch.show && (
        <div
          className="mb-4 rounded-lg px-4 py-3 text-sm border"
          style={{
            background: 'var(--brand-primary-light)',
            borderColor: 'var(--brand-primary)',
            color: 'var(--brand-primary)',
          }}
        >
          {mismatch.connectionIsB2B
            ? "You only have a business account, so you're signing in with that."
            : "You only have a consumer account, so you're signing in with that."
          }
        </div>
      )}

      <ErrorMessageNew title="Trouble logging in?" errors={loginPasswordManager.transaction.errors} />

      <LoginPasswordForm loginPasswordManager={loginPasswordManager} />

      <div className="relative flex items-center my-6">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">{loginPasswordManager.screen.texts?.signupFooterText ?? 'New customers'}</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <a href={signupHref}>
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
