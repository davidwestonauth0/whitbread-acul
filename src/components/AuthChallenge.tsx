import Turnstile from "react-turnstile";
import { useState } from "react";

interface IAuthChallenge {
  siteKey: string;
  onTokenChange?: (token: string) => void;
}

export default function AuthChallenge({ siteKey, onTokenChange }: IAuthChallenge) {
  const [token, setToken] = useState("");

  const updateToken = (nextToken: string) => {
    setToken(nextToken);
    onTokenChange?.(nextToken);
  };

  const captchaWidget = {
    transform: "scale(1.06)",
    transformOrigin: "0 0",
  };

  return (
    <>
      <div style={captchaWidget}>
        <Turnstile
          sitekey={siteKey}
          onVerify={updateToken}
          onExpire={() => updateToken("")}
          onError={() => updateToken("")}
          onTimeout={() => updateToken("")}
          appearance="interaction-only"
          theme="light"
        />
        <input
          type="hidden"
          name="captcha"
          id="captcha"
          value={token}
        />
      </div>
    </>
  );
}
