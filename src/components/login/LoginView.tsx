import React, { useEffect, useRef, useState } from "react";
import { LoginForm } from "./LoginForm";
import { ErrorMessageNew } from "../ErrorMessageNew";
import { ScreenLayout } from "../ScreenLayout";
import WhiteButton from "../WhiteButton";
import Loader from "../Loader";
import { B2B_SIGNUP_URL, isB2BClient } from "../../config/brands";

const AUTO_SUBMIT_SCREEN_NAME = "login-id";

function getAutoSubmitKey(screenName: string, state?: string): string {
  return `acul:auto-submitted:${screenName}:${state ?? ""}`;
}

function hasAutoSubmitted(screenName: string, state?: string): boolean {
  try {
    return sessionStorage.getItem(getAutoSubmitKey(screenName, state)) === "1";
  } catch {
    return false;
  }
}

function markAutoSubmitted(screenName: string, state?: string): void {
  try {
    sessionStorage.setItem(getAutoSubmitKey(screenName, state), "1");
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

type Props = {
  manager: any;
};

export const LoginView: React.FC<Props> = ({ manager }) => {
  const [autoEmail] = useState<string>(() => {
    const email = sessionStorage.getItem("org_select_email") ?? "";
    if (email) sessionStorage.removeItem("org_select_email");
    return email;
  });

  const loginHint = manager.untrustedData?.authorizationParams?.login_hint as
    | string
    | undefined;

  // Immediate auto-submit when CAPTCHA is not required.
  // When CAPTCHA IS enabled, LoginForm renders Turnstile and auto-submits once
  // the #captcha token resolves.
  const [autoSubmitPending] = useState(
    () =>
      Boolean(loginHint) &&
      !manager.screen?.isCaptchaAvailable &&
      !hasAutoSubmitted(AUTO_SUBMIT_SCREEN_NAME, manager.transaction?.state)
  );
  const autoSubmitFiredRef = useRef(false);
  const passkeyRegisteredRef = useRef(false);
  const [autoSubmitFailed, setAutoSubmitFailed] = useState(false);

  const handleSocialLogin = async (connection: string) => {
    try {
      await manager.federatedLogin({ connection });
    } catch (error) {
      console.error("Social login failed:", error);
    }
  };

  useEffect(() => {
    if (!autoSubmitPending || autoSubmitFiredRef.current) return;
    autoSubmitFiredRef.current = true;
    markAutoSubmitted(AUTO_SUBMIT_SCREEN_NAME, manager.transaction?.state);
    Promise.resolve(
      manager.login({
        username: loginHint as string,
      })
    ).catch(() => {
      setAutoSubmitFailed(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSubmitPending]);

  useEffect(() => {
    if (autoSubmitPending) return;

    if (autoEmail) {
      manager.login({ username: autoEmail, captcha: "" });
      return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("email_override")) {
      manager.login({ username: urlParams.get("email_override"), captcha: "" });
      return;
    }
    if (localStorage.getItem("sendOtp")) {
      manager.login({ username: localStorage.getItem("sendOtp"), captcha: "" });
      return;
    }

    // Register passkey autofill against the actual input id ("username") once
    // per mount, swallowing rejections in browsers that disallow conditional UI.
    if (!passkeyRegisteredRef.current && document.getElementById("username")) {
      passkeyRegisteredRef.current = true;
      Promise.resolve(manager.registerPasskeyAutofill("username")).catch(() => {
        // Conditional WebAuthn not permitted or unsupported in this browser
      });
    }
  }, [autoSubmitPending, autoEmail, manager]);

  if (autoEmail || (autoSubmitPending && !autoSubmitFailed)) {
    return (
      <ScreenLayout>
        <div className="flex justify-center py-12">
          <Loader />
        </div>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        {manager.screen.texts.title}
      </h1>
      <p className="text-gray-600 mb-6">
        {manager.screen.texts?.description ?? "Existing customers"}
      </p>

      <ErrorMessageNew
        title="Trouble logging in?"
        errors={manager.transaction.errors}
      />

      <LoginForm manager={manager} />

      <div className="relative flex items-center my-6">
        <div className="flex-1 border-t border-gray-200" />
        <span className="px-3 text-sm text-gray-400 bg-white">
          {manager.screen.texts?.newCustomersSeparatorText ?? "New customers"}
        </span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      <a
        href={
          isB2BClient()
            ? B2B_SIGNUP_URL
            : (manager.screen.signupLink ?? undefined)
        }
      >
        <WhiteButton>{manager.screen.texts.signupActionLinkText}</WhiteButton>
      </a>

      {manager.transaction.alternateConnections?.length > 0 && (
        <div className="mt-6">
          <div className="relative flex items-center my-4">
            <div className="flex-1 border-t border-gray-300" />
            <span className="px-3 text-sm text-gray-500 bg-white">
              {manager.screen.texts?.separatorText ?? "Or continue with"}
            </span>
            <div className="flex-1 border-t border-gray-300" />
          </div>
          <div className="space-y-2">
            {manager.transaction.alternateConnections.map((connection: any) => (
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
