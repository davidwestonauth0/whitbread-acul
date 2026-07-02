// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type RecoveryCodeEnrollmentViewProps = {
  recoveryCodeEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const RecoveryCodeEnrollmentView: React.FC<
  RecoveryCodeEnrollmentViewProps
> = ({ recoveryCodeEnrollmentManager }) => {
  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {recoveryCodeEnrollmentManager.screen.texts?.title ?? 'Save your recovery code'}
      </h2>

      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew
        title="An error occurred"
        errors={recoveryCodeEnrollmentManager.transaction.errors}
      />
      <div className="mb-4">
        <p>{recoveryCodeEnrollmentManager.screen.texts?.description ?? 'Copy or write down this recovery code and store it somewhere safe. You can use it to log in if you lose access to your authenticator app.'}</p>
        <div className="mt-4 space-y-2"></div>
        <p className="mb-6 text-center font-mono text-lg bg-gray-100 p-3 rounded">
          {recoveryCodeEnrollmentManager.screen?.data?.textCode ??
            "******-******"}
        </p>

        <div className="mt-4 space-y-2"></div>

        <button
          onClick={recoveryCodeEnrollmentManager.continue({isCodeCopied: true})}
          className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
        >
          {recoveryCodeEnrollmentManager.screen.texts?.buttonText ?? 'I have saved the code'}
        </button>
      </div>
    </ScreenLayout>
  );
};
