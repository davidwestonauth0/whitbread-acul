import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";
import GreenButton from "../../GreenButton";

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
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {emailListManager.screen.texts?.title ?? 'Verify Your Identity'}
      </h2>
      <p className="text-gray-600 mb-6">{emailListManager.screen.texts?.description ?? ''}</p>

      <ErrorMessageNew title="An error occurred" errors={emailListManager.transaction.errors} />
      <div className="mb-4">
        {emailListManager.user.enrolledPhoneNumbers ? (
          <ul className="mb-4">
            {emailListManager.user.enrolledPhoneNumbers?.map(
              (email: string, index: number) => (
                <li key={index} className="py-2">
                  <GreenButton
                    onClick={() =>
                      emailListManager.selectMfaEmail({ index })
                    }
                  >
                    {email}
                  </GreenButton>
                </li>
              )
            )}
          </ul>
        ) : (
          <p>{emailListManager.screen.texts?.noEmailsEnrolledText ?? 'No emails enrolled.'}</p>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={handleBackAction}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {emailListManager.screen.texts?.backActionText ?? 'Back'}
          </button>
        </div>
      </div>
    </ScreenLayout>
  );
};
