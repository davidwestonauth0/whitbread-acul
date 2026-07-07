import React, { useState } from "react";
import MfaPushList from '@auth0/auth0-acul-js/mfa-push-list';
import { PushListView } from '../../../../components/mfa/push/PushListView';

const PushList: React.FC = () => {
  const [pushListManager] = useState(() => new MfaPushList());
  return (
    <PushListView
      pushListManager={pushListManager}
    />
  );
};

export default PushList;