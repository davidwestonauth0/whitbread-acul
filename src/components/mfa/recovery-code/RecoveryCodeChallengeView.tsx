// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import Loader from "../../Loader";
import { ScreenLayout } from "../../ScreenLayout";

type RecoveryCodeChallengeViewProps = {
  recoveryCodeChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const RecoveryCodeChallengeView: React.FC<
  RecoveryCodeChallengeViewProps
> = ({ recoveryCodeChallengeManager }) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)
    const code = codeRef.current?.value ?? "";
    recoveryCodeChallengeManager.continue({ code: code });
  };

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    await recoveryCodeChallengeManager.tryAnotherMethod();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {recoveryCodeChallengeManager.screen.texts.title}
      </h2>
      <p>{recoveryCodeChallengeManager.screen.texts.description}</p>
      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew
        title="An error occurred"
        errors={recoveryCodeChallengeManager.transaction.errors}
      />
        {isLoading && (
          <div className="flex-grow flex items-center justify-center">
            <Loader />
          </div>
        )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="code"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {recoveryCodeChallengeManager.screen.texts.placeholder}
          </label>
          <input
            type="code"
            id="code"
            autoFocus
            className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
            required
            disabled={isLoading}
            ref={codeRef}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        >
          {recoveryCodeChallengeManager.screen.texts.description}
        </button>
      </form>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack hover:underline"
          href="#"
        >
          {recoveryCodeChallengeManager.screen.texts.pickAuthenticatorText}
        </a>
      </div>
    </ScreenLayout>
  );
};
