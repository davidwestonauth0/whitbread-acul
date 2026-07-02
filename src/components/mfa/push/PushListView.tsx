import React from "react";
import { ErrorMessageNew } from "../../ErrorMessageNew";
import GreenButton from "../../GreenButton";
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
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {pushListManager.screen.texts?.title ?? 'Select a device'}
      </h2>
      <p className="text-gray-600 mb-6">{pushListManager.screen.texts?.description ?? ''}</p>

      <ErrorMessageNew title={pushListManager.screen.texts?.errorTitle ?? 'An error occurred'} errors={pushListManager.transaction.errors} />
      <div className="mb-4">
        {pushListManager.user.enrolledDevices ? (
          <ul className="mb-4">
            {pushListManager.user.enrolledDevices?.map((item: any) => (
              <li key={item.index} className="py-2">
                <GreenButton
                  onClick={() =>
                    pushListManager.selectMfaPushDevice({
                      deviceIndex: item.index,
                    })
                  }
                >
                  {item.device}
                </GreenButton>
              </li>
            ))}
          </ul>
        ) : (
          <p>{pushListManager.screen.texts?.noDevicesText ?? 'No phone numbers enrolled.'}</p>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={handleBackAction}
            disabled={false}
            className="text-[#00798E] text-sm font-semibold hover:underline disabled:opacity-50"
          >
            {pushListManager.screen.texts?.backActionText ?? 'Back'}
          </button>
        </div>
      </div>
    </ScreenLayout>
  );
};
