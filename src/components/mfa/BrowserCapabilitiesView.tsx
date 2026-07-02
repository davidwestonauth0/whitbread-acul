
import React from 'react';
import { ScreenLayout } from '../ScreenLayout';

type BrowserCapabilitiesViewProps = {
  browserCapsManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: () => void;
};

export const BrowserCapabilitiesView: React.FC<BrowserCapabilitiesViewProps> = ({
  onContinue
}) => {

  onContinue();

  return (
    <ScreenLayout showBack={false}>
      <></>
    </ScreenLayout>
  );
};
