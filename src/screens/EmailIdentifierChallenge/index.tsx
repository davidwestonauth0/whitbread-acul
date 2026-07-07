import React, { useState } from "react";
import EmailIdentifierChallengeInstance from "@auth0/auth0-acul-js/email-identifier-challenge";
import { EmailIdentifierChallengeView } from "../../components/email-identifier-challenge/EmailIdentifierChallengeView";

const EmailIdentifierChallenge: React.FC = () => {
  const [manager] = useState(() => new EmailIdentifierChallengeInstance());
  return <EmailIdentifierChallengeView manager={manager} />;
};

export default EmailIdentifierChallenge;
