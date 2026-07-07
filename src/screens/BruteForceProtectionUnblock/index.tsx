import React, { useState } from "react";
import BruteForceProtectionUnblockInstance from "@auth0/auth0-acul-js/brute-force-protection-unblock";
import { BruteForceUnblockView } from "../../components/brute-force-protection/BruteForceUnblockView";

const BruteForceProtectionUnblock: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblockInstance());
  return <BruteForceUnblockView manager={manager} />;
};

export default BruteForceProtectionUnblock;
