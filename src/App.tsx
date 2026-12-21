import React, { useEffect } from "react";
import { getCurrentScreen } from "@auth0/auth0-acul-js";
import { ExperimentDebugWidget } from "./components/ui/ExperimentDebugWidget";
import "./index.css";

// Auth screens
import LoginPassword from "./screens/LoginPassword";
import LoginId from "./screens/LoginId";
import Login from "./screens/Login";
import SignupId from "./screens/SignupId";
import Signup from "./screens/Signup";
import SignupPassword from "./screens/SignupPassword";
import RedeemTicket from "./screens/RedeemTicket";

// Passwordless
import PasswordlessEmail from "./screens/PasswordlessEmail";
import PasswordlessSms from "./screens/PasswordlessSms";

// Identifier verification
import EmailIdentifierChallenge from "./screens/EmailIdentifierChallenge";
import VerifyPhone from "./screens/VerifyPhone";
import PhoneIdentifierEnrollment from "./screens/PhoneIdentifierEnrollment";
import EmailOtpChallenge from "./screens/EmailOtpChallenge";

// Email verification
import LoginEmailVerification from "./screens/LoginEmailVerification";
import EmailVerificationResult from "./screens/EmailVerificationResult";

// Reset password
import ResetPassword from "./screens/reset-password/ResetPassword";
import ResetPasswordRequest from "./screens/reset-password/ResetPasswordRequest";
import ResetPasswordSuccess from "./screens/reset-password/ResetPasswordSuccess";
import ResetPasswordEmail from "./screens/reset-password/ResetPasswordEmail";
import ResetPasswordError from "./screens/reset-password/ResetPasswordError";

// Logout
import Logout from "./screens/Logout";
import LogoutAborted from "./screens/LogoutAborted";
import LogoutComplete from "./screens/LogoutComplete";

// Organizations
import OrgPicker from "./screens/organizations/OrgPicker";
import OrgSelect from "./screens/organizations/OrgSelect";
import AcceptOrgInvite from "./screens/organizations/AcceptOrgInvite";

// Confirmation
import ConfirmationScreen from "./screens/Confirmation";

// Consent
import Consent from "./screens/Consent";
import CustomizedConsent from "./screens/CustomizedConsent";
import PendingConsent from "./screens/Consent/PendingConsent";

// Captcha
import InterstitialCaptcha from "./screens/InterstitialCaptcha";

// MFA - enroll/options
import BeginEnrollOptions from "./screens/mfa/BeginEnrollOptions";
import BrowserCapabilities from "./screens/mfa/BrowserCapabilities";
import ChallengeOptions from "./screens/mfa/ChallengeOptions";
import EnrollResult from "./screens/mfa/EnrollResult";

// MFA - email
import EmailChallenge from "./screens/mfa/email/EmailChallenge";
import EmailList from "./screens/mfa/email/EmailList";

// MFA - OTP
import OTPChallenge from "./screens/mfa/otp/OTPChallenge";
import OTPEnrollCode from "./screens/mfa/otp/OTPEnrollCode";
import OTPEnrollQR from "./screens/mfa/otp/OTPEnrollQR";

// MFA - SMS
import SMSChallenge from "./screens/mfa/sms/SMSChallenge";
import SMSList from "./screens/mfa/sms/SMSList";
import SMSEnroll from "./screens/mfa/sms/SMSEnroll";
import SMSCountryCodes from "./screens/mfa/sms/SMSCountryCodes";

// MFA - voice/phone
import VoiceChallenge from "./screens/mfa/voice/VoiceChallenge";
import VoiceEnroll from "./screens/mfa/voice/VoiceEnroll";
import PhoneChallenge from "./screens/mfa/phone/PhoneChallenge";
import PhoneEnroll from "./screens/mfa/phone/PhoneEnroll";

// MFA - recovery code
import RecoveryCodeChallenge from "./screens/mfa/recovery-code/RecoveryCodeChallenge";
import RecoveryCodeEnroll from "./screens/mfa/recovery-code/RecoveryCodeEnrollment";
import RecoveryCodeChallengeNewCode from "./screens/mfa/recovery-code/RecoveryCodeChallengeNewCode";

// MFA - push
import PushChallenge from "./screens/mfa/push/PushChallenge";
import PushEnrollQR from "./screens/mfa/push/PushEnrollQR";
import PushList from "./screens/mfa/push/PushList";
import PushWelcome from "./screens/mfa/push/PushWelcome";

// MFA - WebAuthn
import MfaWebAuthnRoamingEnrollment from "./screens/mfa/webauthn/WebAuthnRoamingEnrollment";
import MfaWebAuthnRoamingChallenge from "./screens/mfa/webauthn/WebAuthnRoamingChallenge";
import MfaWebAuthnPlatformEnrollment from "./screens/mfa/webauthn/WebAuthnPlatformEnrollment";
import MfaWebAuthnPlatformChallenge from "./screens/mfa/webauthn/WebAuthnPlatformChallenge";
import MfaWebAuthnError from "./screens/mfa/webauthn/WebAuthnError";
import MfaWebAuthnEnrollmentSuccess from "./screens/mfa/webauthn/WebAuthnEnrollmentSuccess";
import MfaWebAuthnChangeKeyNickname from "./screens/mfa/webauthn/WebAuthnChangeKeyNickname";
import MfaWebAuthnNotAvailableError from "./screens/mfa/webauthn/WebAuthnNotAvailableError";

// Device code
import DeviceCodeActivation from "./screens/device-code/DeviceCodeActivation";
import DeviceCodeActivationAllowed from "./screens/device-code/DeviceCodeActivationAllowed";
import DeviceCodeActivationDenied from "./screens/device-code/DeviceCodeActivationDenied";
import DeviceCodeConfirmation from "./screens/device-code/DeviceCodeConfirmation";

// Brute force protection
import BruteForceProtectionUnblock from "./screens/BruteForceProtectionUnblock";
import BruteForceProtectionUnblockFailure from "./screens/BruteForceProtectionUnblockFailure";
import BruteForceProtectionUnblockSuccess from "./screens/BruteForceProtectionUnblockSuccess";

// Passkey
import PasskeyEnrollment from "./screens/passkey/PasskeyEnrollment";
import PasskeyEnrollmentLocal from "./screens/passkey/PasskeyEnrollmentLocal";

// Reset password MFA
import MfaPasswordResetEmailChallenge from "./screens/reset-password/mfa/email/EmailChallenge";
import MfaPasswordResetOtpChallenge from "./screens/reset-password/mfa/otp/OTPChallenge";
import MfaPasswordResetPushChallenge from "./screens/reset-password/mfa/push/PushChallenge";
import MfaPasswordResetSmsChallenge from "./screens/reset-password/mfa/sms/SMSChallenge";
import MfaPasswordResetPhoneChallenge from "./screens/reset-password/mfa/phone/PhoneChallenge";
import MfaPasswordResetVoiceChallenge from "./screens/reset-password/mfa/voice/VoiceChallenge";
import MfaPasswordResetRecoveryCodeChallenge from "./screens/reset-password/mfa/recovery-code/RecoveryCodeChallenge";
import MfaPasswordResetWebauthnPlatformChallenge from "./screens/reset-password/mfa/webauthn/WebAuthnPlatformChallenge";
import MfaPasswordResetWebauthnRoamingChallenge from "./screens/reset-password/mfa/webauthn/WebAuthnRoamingChallenge";

const AAD_EDGE_SCRIPT_SRC =
  "https://aad-edge.demotime.dev/v1/a-7eb199d98ffce234.js";

function loadAadEdgeScript() {
  if (document.querySelector(`script[src="${AAD_EDGE_SCRIPT_SRC}"]`)) return;

  const script = document.createElement("script");
  script.src = AAD_EDGE_SCRIPT_SRC;
  script.integrity =
    "sha384-frGZ2Y/84jSCNMd+r4Q7PCWW5srxyIgaX++vjRDO4RjHCeIQVXyy7bSP3jVqaK+o";
  script.crossOrigin = "anonymous";
  script.defer = true;
  script.setAttribute("data-key", "aad_pk_51ARG6R0TA9omP73j3Gav7");
  document.head.appendChild(script);
}

const SCREEN_MAP: Record<string, React.ComponentType> = {
  // Auth
  "login-id": LoginId,
  login: Login,
  "signup-id": SignupId,
  signup: Signup,
  "signup-password": SignupPassword,
  "login-password": LoginPassword,
  "redeem-ticket": RedeemTicket,

  // Passwordless
  "login-passwordless-email-code": PasswordlessEmail,
  "login-passwordless-sms-otp": PasswordlessSms,

  // Identifier verification
  "email-identifier-challenge": EmailIdentifierChallenge,
  "phone-identifier-challenge": VerifyPhone,
  "phone-identifier-enrollment": PhoneIdentifierEnrollment,
  "email-otp-challenge": EmailOtpChallenge,

  // Email verification
  "login-email-verification": LoginEmailVerification,
  "email-verification-result": EmailVerificationResult,

  // Reset password
  "reset-password": ResetPassword,
  "reset-password-request": ResetPasswordRequest,
  "reset-password-email": ResetPasswordEmail,
  "reset-password-success": ResetPasswordSuccess,
  "reset-password-error": ResetPasswordError,

  // Logout
  logout: Logout,
  "logout-aborted": LogoutAborted,
  "logout-complete": LogoutComplete,

  // Organizations
  "organization-selection": OrgSelect,
  "organization-picker": OrgPicker,
  "accept-invitation": AcceptOrgInvite,
  confirmation: ConfirmationScreen,

  // Consent
  consent: Consent,
  "customized-consent": CustomizedConsent,
  "pending-consent": PendingConsent,

  // Captcha
  "interstitial-captcha": InterstitialCaptcha,

  // MFA
  "mfa-detect-browser-capabilities": BrowserCapabilities,
  "mfa-login-options": ChallengeOptions,
  "mfa-enroll-result": EnrollResult,
  "mfa-begin-enroll-options": BeginEnrollOptions,
  "mfa-email-challenge": EmailChallenge,
  "mfa-email-list": EmailList,
  "mfa-otp-enrollment-qr": OTPEnrollQR,
  "mfa-otp-enrollment-code": OTPEnrollCode,
  "mfa-otp-challenge": OTPChallenge,
  "mfa-sms-enrollment": SMSEnroll,
  "mfa-sms-challenge": SMSChallenge,
  "mfa-sms-list": SMSList,
  "mfa-country-codes": SMSCountryCodes,
  "mfa-voice-enrollment": VoiceEnroll,
  "mfa-voice-challenge": VoiceChallenge,
  "mfa-phone-enrollment": PhoneEnroll,
  "mfa-phone-challenge": PhoneChallenge,
  "mfa-recovery-code-enrollment": RecoveryCodeEnroll,
  "mfa-recovery-code-challenge": RecoveryCodeChallenge,
  "mfa-recovery-code-challenge-new-code": RecoveryCodeChallengeNewCode,
  "mfa-push-welcome": PushWelcome,
  "mfa-push-enrollment-qr": PushEnrollQR,
  "mfa-push-challenge-push": PushChallenge,
  "mfa-push-list": PushList,
  "mfa-webauthn-roaming-enrollment": MfaWebAuthnRoamingEnrollment,
  "mfa-webauthn-roaming-challenge": MfaWebAuthnRoamingChallenge,
  "mfa-webauthn-platform-enrollment": MfaWebAuthnPlatformEnrollment,
  "mfa-webauthn-platform-challenge": MfaWebAuthnPlatformChallenge,
  "mfa-webauthn-error": MfaWebAuthnError,
  "mfa-webauthn-enrollment-success": MfaWebAuthnEnrollmentSuccess,
  "mfa-webauthn-change-key-nickname": MfaWebAuthnChangeKeyNickname,
  "mfa-webauthn-not-available-error": MfaWebAuthnNotAvailableError,

  // Device code
  "device-code-activation-allowed": DeviceCodeActivationAllowed,
  "device-code-activation-denied": DeviceCodeActivationDenied,
  "device-code-activation": DeviceCodeActivation,
  "device-code-confirmation": DeviceCodeConfirmation,

  // Brute force protection
  "brute-force-protection-unblock": BruteForceProtectionUnblock,
  "brute-force-protection-unblock-failure": BruteForceProtectionUnblockFailure,
  "brute-force-protection-unblock-success": BruteForceProtectionUnblockSuccess,

  // Passkey
  "passkey-enrollment": PasskeyEnrollment,
  "passkey-enrollment-local": PasskeyEnrollmentLocal,

  // Reset password MFA
  "reset-password-mfa-email-challenge": MfaPasswordResetEmailChallenge,
  "reset-password-mfa-otp-challenge": MfaPasswordResetOtpChallenge,
  "reset-password-mfa-push-challenge-push": MfaPasswordResetPushChallenge,
  "reset-password-mfa-sms-challenge": MfaPasswordResetSmsChallenge,
  "reset-password-mfa-phone-challenge": MfaPasswordResetPhoneChallenge,
  "reset-password-mfa-voice-challenge": MfaPasswordResetVoiceChallenge,
  "reset-password-mfa-recovery-code-challenge": MfaPasswordResetRecoveryCodeChallenge,
  "reset-password-mfa-webauthn-platform-challenge": MfaPasswordResetWebauthnPlatformChallenge,
  "reset-password-mfa-webauthn-roaming-challenge": MfaPasswordResetWebauthnRoamingChallenge,
};

const App: React.FC = () => {
  const [screen] = React.useState<string>(() => getCurrentScreen() ?? "login-id");

  useEffect(() => {
    loadAadEdgeScript();
  }, []);

  const ScreenComponent = SCREEN_MAP[screen] ?? LoginId;

  return (
    <>
      <ScreenComponent />
      <ExperimentDebugWidget />
    </>
  );
};

export default App;
