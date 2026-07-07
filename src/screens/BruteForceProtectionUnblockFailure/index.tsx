import React, { useState } from "react";
import BruteForceProtectionUnblockFailureInstance from "@auth0/auth0-acul-js/brute-force-protection-unblock-failure";
import { BruteForceUnblockFailureView } from "../../components/brute-force-protection/BruteForceUnblockFailureView";

const BruteForceProtectionUnblockFailure: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblockFailureInstance());
  return <BruteForceUnblockFailureView manager={manager} />;
};

export default BruteForceProtectionUnblockFailure;
