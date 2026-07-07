import React, { useState } from "react";
import MfaSmsList from '@auth0/auth0-acul-js/mfa-sms-list';
import { SMSListView } from '../../../../components/mfa/sms/SMSListView';

const SMSList: React.FC = () => {
  const [smsListManager] = useState(() => new MfaSmsList());
  return (
    <SMSListView
      smsListManager={smsListManager}
    />
  );
};

export default SMSList;