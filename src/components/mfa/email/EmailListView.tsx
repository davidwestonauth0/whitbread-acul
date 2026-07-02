// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type EmailListViewProps = {
  emailListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const EmailListView: React.FC<EmailListViewProps> = ({
  emailListManager,
}) => {
  const handleBackAction = async () => {
    try {
      await emailListManager.backAction();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {emailListManager.screen.texts?.title ?? 'Verify Your Identity'}
      </h2>
      {emailListManager.screen.texts?.description ?? ''}

      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={emailListManager.transaction.errors} />
      <div className="mb-4">
        {emailListManager.user.enrolledPhoneNumbers ? (
          <ul className="mb-4">
            {emailListManager.user.enrolledPhoneNumbers?.map(
              (email: string, index: number) => (
                <li key={index} className="py-2">
                  <button
                    onClick={() =>
                      emailListManager.selectMfaEmail({ index })
                    }
                    className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
                  >
                    {email}
                  </button>
                </li>
              )
            )}
          </ul>
        ) : (
          <p>{emailListManager.screen.texts?.noEmailsEnrolledText ?? 'No emails enrolled.'}</p>
        )}

        <div className="mt-4 space-y-2"></div>
        <div className="text-center">
          <a
            onClick={handleBackAction}
            className="text-nextBlack hover:underline"
            href="#"
          >
            {emailListManager.screen.texts?.backActionText ?? 'Back'}
          </a>
        </div>
      </div>
    </ScreenLayout>
  );
};
