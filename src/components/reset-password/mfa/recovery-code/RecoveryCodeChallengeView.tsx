// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessageNew } from "../../../ErrorMessageNew";
import { ScreenLayout } from "../../../ScreenLayout";

type RecoveryCodeChallengeViewProps = {
  recoveryCodeChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string) => void;
};

export const RecoveryCodeChallengeView: React.FC<
  RecoveryCodeChallengeViewProps
> = ({ recoveryCodeChallengeManager, onContinue }) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    onContinue(code);
  };

  const handleTryAnotherMethod = async () => {
    await recoveryCodeChallengeManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-3xl font-bold mb-6">{recoveryCodeChallengeManager.screen.texts?.title ?? 'Verify your identity'}</h2>
      <p>
        {recoveryCodeChallengeManager.screen.texts?.description ?? 'Enter your recovery code.'}
      </p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={recoveryCodeChallengeManager.transaction.errors} />
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {recoveryCodeChallengeManager.screen.texts?.recoveryCodeLabel ?? 'Recovery Code'}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter the code"
            required
            ref={codeRef}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        >
          {recoveryCodeChallengeManager.screen.texts?.buttonText ?? 'Continue'}
        </button>
      </form>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {recoveryCodeChallengeManager.screen.texts?.tryAnotherMethodText ?? 'Try another method'}
        </a>
      </div>
      <div className="border-t border-gray-300 my-4" />
    </ScreenLayout>
  );
};
