import React, { useState } from "react";
import BruteForceProtectionUnblockSuccessInstance from "@auth0/auth0-acul-js/brute-force-protection-unblock-success";
import { BruteForceUnblockSuccessView } from "../../components/brute-force-protection/BruteForceUnblockSuccessView";

const BruteForceProtectionUnblockSuccess: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblockSuccessInstance());
  return <BruteForceUnblockSuccessView manager={manager} />;
};

export default BruteForceProtectionUnblockSuccess;
