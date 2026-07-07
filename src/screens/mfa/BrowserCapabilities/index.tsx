import React, { useState } from "react";
import MfaDetectBrowserCapabilities from "@auth0/auth0-acul-js/mfa-detect-browser-capabilities";
import { BrowserCapabilitiesView } from '../../../components/mfa/BrowserCapabilitiesView';

const BrowserCapabilities: React.FC = () => {
  const [manager] = useState(() => new MfaDetectBrowserCapabilities());
  console.log(manager);
  return <BrowserCapabilitiesView manager={manager} />;
};

export default BrowserCapabilities;