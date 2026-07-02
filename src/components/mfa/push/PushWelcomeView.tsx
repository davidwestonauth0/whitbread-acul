// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type PushWelcomeViewProps = {
  pushWelcomeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushWelcomeView: React.FC<PushWelcomeViewProps> = ({
  pushWelcomeManager,
}) => {
  const handleTryAnotherMethod = async () => {
    await pushWelcomeManager.pickAuthenticator();
  };

  const handleContinue = async () => {
    await pushWelcomeManager.enroll();
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {pushWelcomeManager.screen.texts.title}
      </h2>
      <p>{pushWelcomeManager.screen.texts.description}</p>
      <ErrorMessageNew title="An error occurred" errors={pushWelcomeManager.transaction.errors} />
      <div className="mt-4 space-y-2"></div>
      <button
        type="submit"
        className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        onClick={() => handleContinue()}
      >
        Continue
      </button>

      <div className="mt-4 space-y-2"></div>
      <div className="text-center">
        <a
          onClick={handleTryAnotherMethod}
          className="text-nextBlack hover:underline"
          href="#"
        >
          Try another method
        </a>
      </div>
    </ScreenLayout>
  );
};
