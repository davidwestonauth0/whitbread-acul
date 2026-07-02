// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type SMSListViewProps = {
  smsListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SMSListView: React.FC<SMSListViewProps> = ({ smsListManager }) => {
  console.log(smsListManager.user.enrolledPhoneNumbers);
  const handleBackAction = async () => {
    try {
      await smsListManager.backAction();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {smsListManager.screen.texts?.title ?? 'Choose a phone number'}
      </h2>
      <p>{smsListManager.screen.texts?.description ?? ''}</p>

      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title="An error occurred" errors={smsListManager.transaction.errors} />
      <div className="mb-4">
        {smsListManager.user.enrolledPhoneNumbers ? (
          <ul className="mb-4">
            {smsListManager.user.enrolledPhoneNumbers?.map(
              (item: any) => (
                <li key={item.index} className="py-2">
                  <button
                    onClick={() =>
                      smsListManager.selectPhoneNumber({
                        index: item.id,
                      })
                    }
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  >
                    {item.phoneNumber}
                  </button>
                </li>
              )
            )}
          </ul>
        ) : (
          <p>{smsListManager.screen.texts?.noEnrolledPhonesText ?? 'No phone numbers enrolled.'}</p>
        )}

        <div className="mt-4 space-y-2"></div>
        <div className="text-center">
          <a
            onClick={handleBackAction}
            className="text-nextBlack hover:underline"
            href="#"
          >
            {smsListManager.screen.texts?.backActionText ?? 'Back'}
          </a>
        </div>
      </div>
    </ScreenLayout>
  );
};
