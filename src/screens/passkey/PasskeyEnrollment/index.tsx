import React, { useState } from "react";
import PasskeyEnrollment from '@auth0/auth0-acul-js/passkey-enrollment';
import { PasskeyEnrollmentView } from '../../../components/passkey/PasskeyEnrollmentView';

const PasskeyEnrollmentScreen: React.FC = () => {
  const [passkeyEnrollmentManager] = useState(() => new PasskeyEnrollment());

  return (
    <PasskeyEnrollmentView
      passkeyEnrollmentManager={passkeyEnrollmentManager}
    />
  );
};

export default PasskeyEnrollmentScreen;