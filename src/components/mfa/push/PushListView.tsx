// components/LoginView.tsx
import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import { ScreenLayout } from "../../ScreenLayout";

type PushListViewProps = {
  pushListManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushListView: React.FC<PushListViewProps> = ({
  pushListManager,
}) => {
  console.log(pushListManager.user.enrolledDevices);
  const handleBackAction = async () => {
    try {
      await pushListManager.goBack();
    } catch (error) {
      console.error("Failed to go back:", error);
    }
  };

  return (
    <ScreenLayout>
      <h2 className="text-xl text-center font-bold mb-6">
        {pushListManager.screen.texts?.title ?? 'Select a device'}
      </h2>
      <p>{pushListManager.screen.texts?.description ?? ''}</p>

      <div className="mt-4 space-y-2"></div>
      <ErrorMessageNew title={pushListManager.screen.texts?.errorTitle ?? 'An error occurred'} errors={pushListManager.transaction.errors} />
      <div className="mb-4">
        {pushListManager.user.enrolledDevices ? (
          <ul className="mb-4">
            {pushListManager.user.enrolledDevices?.map((item: any) => (
              <li key={item.index} className="py-2">
                <button
                  onClick={() =>
                    pushListManager.selectMfaPushDevice({
                      deviceIndex: item.index,
                    })
                  }
                  className="w-full bg-nextBlack bold text-white py-2 px-4 rounded-md transition duration-300"
                >
                  {item.device}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>{pushListManager.screen.texts?.noDevicesText ?? 'No phone numbers enrolled.'}</p>
        )}

        <div className="mt-4 space-y-2"></div>
        <div className="text-center">
          <a
            onClick={handleBackAction}
            className="text-nextBlack hover:underline"
            href="#"
          >
            {pushListManager.screen.texts?.backActionText ?? 'Back'}
          </a>
        </div>
      </div>
    </ScreenLayout>
  );
};
