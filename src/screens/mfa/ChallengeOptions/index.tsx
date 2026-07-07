import React, { useState } from "react";
import MfaLoginOptions from "@auth0/auth0-acul-js/mfa-login-options";
import { ChallengeOptionsView } from "../../../components/mfa/ChallengeOptionsView";

const ChallengeOptions: React.FC = () => {
  const [manager] = useState(() => new MfaLoginOptions());
  console.log(manager);
  return <ChallengeOptionsView manager={manager} />;
};

export default ChallengeOptions;
