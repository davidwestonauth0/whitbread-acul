import React from 'react';
import { ScreenLayout } from '../ScreenLayout';

type BrowserCapabilitiesViewProps = {
  manager: any;
};

export const BrowserCapabilitiesView: React.FC<BrowserCapabilitiesViewProps> = ({
  manager
}) => {

  manager.detectCapabilities();

  return (
    <ScreenLayout showBack={false}>
      <></>
    </ScreenLayout>
  );
};
