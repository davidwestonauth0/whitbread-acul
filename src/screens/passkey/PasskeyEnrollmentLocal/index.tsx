import React, { useState } from "react";
import PasskeyEnrollmentLocal from '@auth0/auth0-acul-js/passkey-enrollment-local';
import { PasskeyEnrollmentLocalView } from '../../../components/passkey/PasskeyEnrollmentLocalView';

const PasskeyEnrollmentLocal_: React.FC = () => {
  const [manager] = useState(() => new PasskeyEnrollmentLocal());
  return <PasskeyEnrollmentLocalView passkeyEnrollmentLocalManager={manager} />;
};

export default PasskeyEnrollmentLocal_;