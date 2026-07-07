import React, { useState } from "react";
import MfaRecoveryCodeEnrollment from '@auth0/auth0-acul-js/mfa-recovery-code-enrollment';
import { RecoveryCodeEnrollmentView } from '../../../../components/mfa/recovery-code/RecoveryCodeEnrollmentView';

const RecoveryCodeEnrollment: React.FC = () => {
  const [manager] = useState(() => new MfaRecoveryCodeEnrollment());
  return <RecoveryCodeEnrollmentView manager={manager} />;
};

export default RecoveryCodeEnrollment;