import React, { useEffect, Suspense } from "react";
import { getCurrentScreen } from "@auth0/auth0-acul-js";
import { ExperimentDebugWidget } from "./components/ui/ExperimentDebugWidget";
import "./index.css";

// Auth screens
const LoginPassword = React.lazy(() => import("./screens/LoginPassword"));
const LoginId = React.lazy(() => import("./screens/LoginId"));
const Login = React.lazy(() => import("./screens/Login"));
const SignupId = React.lazy(() => import("./screens/SignupId"));
const Signup = React.lazy(() => import("./screens/Signup"));
const SignupPassword = React.lazy(() => import("./screens/SignupPassword"));
const RedeemTicket = React.lazy(() => import("./screens/RedeemTicket"));

// Passwordless
const PasswordlessEmail = React.lazy(() => import("./screens/PasswordlessEmail"));
const PasswordlessSms = React.lazy(() => import("./screens/PasswordlessSms"));

// Identifier verification
const EmailIdentifierChallenge = React.lazy(() => import("./screens/EmailIdentifierChallenge"));
const VerifyPhone = React.lazy(() => import("./screens/VerifyPhone"));
const PhoneIdentifierEnrollment = React.lazy(() => import("./screens/PhoneIdentifierEnrollment"));
const EmailOtpChallenge = React.lazy(() => import("./screens/EmailOtpChallenge"));

// Email verification
const LoginEmailVerification = React.lazy(() => import("./screens/LoginEmailVerification"));
const EmailVerificationResult = React.lazy(() => import("./screens/EmailVerificationResult"));

// Reset password
const ResetPassword = React.lazy(() => import("./screens/reset-password/ResetPassword"));
const ResetPasswordRequest = React.lazy(() => import("./screens/reset-password/ResetPasswordRequest"));
const ResetPasswordSuccess = React.lazy(() => import("./screens/reset-password/ResetPasswordSuccess"));
const ResetPasswordEmail = React.lazy(() => import("./screens/reset-password/ResetPasswordEmail"));
const ResetPasswordError = React.lazy(() => import("./screens/reset-password/ResetPasswordError"));

// Logout
const Logout = React.lazy(() => import("./screens/Logout"));
const LogoutAborted = React.lazy(() => import("./screens/LogoutAborted"));
const LogoutComplete = React.lazy(() => import("./screens/LogoutComplete"));

// Organizations
const OrgPicker = React.lazy(() => import("./screens/organizations/OrgPicker"));
const OrgSelect = React.lazy(() => import("./screens/organizations/OrgSelect"));
const AcceptOrgInvite = React.lazy(() => import("./screens/organizations/AcceptOrgInvite"));

// Confirmation
const ConfirmationScreen = React.lazy(() => import("./screens/Confirmation"));

// Consent
const Consent = React.lazy(() => import("./screens/Consent"));
const CustomizedConsent = React.lazy(() => import("./screens/CustomizedConsent"));
const PendingConsent = React.lazy(() => import("./screens/consent/PendingConsent"));

// Captcha
const InterstitialCaptcha = React.lazy(() => import("./screens/InterstitialCaptcha"));

// MFA - enroll/options
const BeginEnrollOptions = React.lazy(() => import("./screens/mfa/BeginEnrollOptions"));
const BrowserCapabilities = React.lazy(() => import("./screens/mfa/BrowserCapabilities"));
const ChallengeOptions = React.lazy(() => import("./screens/mfa/ChallengeOptions"));
const EnrollResult = React.lazy(() => import("./screens/mfa/EnrollResult"));

// MFA - email
const EmailChallenge = React.lazy(() => import("./screens/mfa/email/EmailChallenge"));
const EmailList = React.lazy(() => import("./screens/mfa/email/EmailList"));

// MFA - OTP
const OTPChallenge = React.lazy(() => import("./screens/mfa/otp/OTPChallenge"));
const OTPEnrollCode = React.lazy(() => import("./screens/mfa/otp/OTPEnrollCode"));
const OTPEnrollQR = React.lazy(() => import("./screens/mfa/otp/OTPEnrollQR"));

// MFA - SMS
const SMSChallenge = React.lazy(() => import("./screens/mfa/sms/SMSChallenge"));
const SMSList = React.lazy(() => import("./screens/mfa/sms/SMSList"));
const SMSEnroll = React.lazy(() => import("./screens/mfa/sms/SMSEnroll"));
const SMSCountryCodes = React.lazy(() => import("./screens/mfa/sms/SMSCountryCodes"));

// MFA - voice/phone
const VoiceChallenge = React.lazy(() => import("./screens/mfa/voice/VoiceChallenge"));
const VoiceEnroll = React.lazy(() => import("./screens/mfa/voice/VoiceEnroll"));
const PhoneChallenge = React.lazy(() => import("./screens/mfa/phone/PhoneChallenge"));
const PhoneEnroll = React.lazy(() => import("./screens/mfa/phone/PhoneEnroll"));

// MFA - recovery code
const RecoveryCodeChallenge = React.lazy(() => import("./screens/mfa/recovery-code/RecoveryCodeChallenge"));
const RecoveryCodeEnroll = React.lazy(() => import("./screens/mfa/recovery-code/RecoveryCodeEnrollment"));
const RecoveryCodeChallengeNewCode = React.lazy(() => import("./screens/mfa/recovery-code/RecoveryCodeChallengeNewCode"));

// MFA - push
const PushChallenge = React.lazy(() => import("./screens/mfa/push/PushChallenge"));
const PushEnrollQR = React.lazy(() => import("./screens/mfa/push/PushEnrollQR"));
const PushList = React.lazy(() => import("./screens/mfa/push/PushList"));
const PushWelcome = React.lazy(() => import("./screens/mfa/push/PushWelcome"));

// MFA - WebAuthn
const MfaWebAuthnRoamingEnrollment = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnRoamingEnrollment"));
const MfaWebAuthnRoamingChallenge = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnRoamingChallenge"));
const MfaWebAuthnPlatformEnrollment = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnPlatformEnrollment"));
const MfaWebAuthnPlatformChallenge = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnPlatformChallenge"));
const MfaWebAuthnError = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnError"));
const MfaWebAuthnEnrollmentSuccess = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnEnrollmentSuccess"));
const MfaWebAuthnChangeKeyNickname = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnChangeKeyNickname"));
const MfaWebAuthnNotAvailableError = React.lazy(() => import("./screens/mfa/webauthn/WebAuthnNotAvailableError"));

// Device code
const DeviceCodeActivation = React.lazy(() => import("./screens/device-code/DeviceCodeActivation"));
const DeviceCodeActivationAllowed = React.lazy(() => import("./screens/device-code/DeviceCodeActivationAllowed"));
const DeviceCodeActivationDenied = React.lazy(() => import("./screens/device-code/DeviceCodeActivationDenied"));
const DeviceCodeConfirmation = React.lazy(() => import("./screens/device-code/DeviceCodeConfirmation"));

// Brute force protection
const BruteForceProtectionUnblock = React.lazy(() => import("./screens/BruteForceProtectionUnblock"));
const BruteForceProtectionUnblockFailure = React.lazy(() => import("./screens/BruteForceProtectionUnblockFailure"));
const BruteForceProtectionUnblockSuccess = React.lazy(() => import("./screens/BruteForceProtectionUnblockSuccess"));

// Passkey
const PasskeyEnrollment = React.lazy(() => import("./screens/passkey/PasskeyEnrollment"));
const PasskeyEnrollmentLocal = React.lazy(() => import("./screens/passkey/PasskeyEnrollmentLocal"));

// Reset password MFA
const MfaPasswordResetEmailChallenge = React.lazy(() => import("./screens/reset-password/mfa/email/EmailChallenge"));
const MfaPasswordResetOtpChallenge = React.lazy(() => import("./screens/reset-password/mfa/otp/OTPChallenge"));
const MfaPasswordResetPushChallenge = React.lazy(() => import("./screens/reset-password/mfa/push/PushChallenge"));
const MfaPasswordResetSmsChallenge = React.lazy(() => import("./screens/reset-password/mfa/sms/SMSChallenge"));
const MfaPasswordResetPhoneChallenge = React.lazy(() => import("./screens/reset-password/mfa/phone/PhoneChallenge"));
const MfaPasswordResetVoiceChallenge = React.lazy(() => import("./screens/reset-password/mfa/voice/VoiceChallenge"));
const MfaPasswordResetRecoveryCodeChallenge = React.lazy(() => import("./screens/reset-password/mfa/recovery-code/RecoveryCodeChallenge"));
const MfaPasswordResetWebauthnPlatformChallenge = React.lazy(() => import("./screens/reset-password/mfa/webauthn/WebAuthnPlatformChallenge"));
const MfaPasswordResetWebauthnRoamingChallenge = React.lazy(() => import("./screens/reset-password/mfa/webauthn/WebAuthnRoamingChallenge"));

const SCREEN_MAP: Record<string, React.LazyExoticComponent<React.FC>> = {
  // Auth
  "login-id": LoginId,
  "login": Login,
  "signup-id": SignupId,
  "signup": Signup,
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
  "reset-password-success": ResetPasswordSuccess,
  "reset-password-email": ResetPasswordEmail,
  "reset-password-error": ResetPasswordError,

  // Logout
  "logout": Logout,
  "logout-aborted": LogoutAborted,
  "logout-complete": LogoutComplete,

  // Organizations
  "organization-selection": OrgSelect,
  "organization-picker": OrgPicker,
  "accept-invitation": AcceptOrgInvite,

  // Confirmation
  "confirmation": ConfirmationScreen,

  // Consent
  "consent": Consent,
  "customized-consent": CustomizedConsent,
  "pending-consent": PendingConsent,

  // Captcha
  "interstitial-captcha": InterstitialCaptcha,

  // MFA - enroll/options
  "mfa-detect-browser-capabilities": BrowserCapabilities,
  "mfa-login-options": ChallengeOptions,
  "mfa-enroll-result": EnrollResult,
  "mfa-begin-enroll-options": BeginEnrollOptions,

  // MFA - email
  "mfa-email-challenge": EmailChallenge,
  "mfa-email-list": EmailList,

  // MFA - OTP
  "mfa-otp-challenge": OTPChallenge,
  "mfa-otp-enrollment-code": OTPEnrollCode,
  "mfa-otp-enrollment-qr": OTPEnrollQR,

  // MFA - SMS
  "mfa-sms-challenge": SMSChallenge,
  "mfa-sms-list": SMSList,
  "mfa-sms-enrollment": SMSEnroll,
  "mfa-country-codes": SMSCountryCodes,

  // MFA - voice/phone
  "mfa-voice-challenge": VoiceChallenge,
  "mfa-voice-enrollment": VoiceEnroll,
  "mfa-phone-challenge": PhoneChallenge,
  "mfa-phone-enrollment": PhoneEnroll,

  // MFA - recovery code
  "mfa-recovery-code-challenge": RecoveryCodeChallenge,
  "mfa-recovery-code-enrollment": RecoveryCodeEnroll,
  "mfa-recovery-code-challenge-new-code": RecoveryCodeChallengeNewCode,

  // MFA - push
  "mfa-push-challenge-push": PushChallenge,
  "mfa-push-enrollment-qr": PushEnrollQR,
  "mfa-push-list": PushList,
  "mfa-push-welcome": PushWelcome,

  // MFA - WebAuthn
  "mfa-webauthn-roaming-enrollment": MfaWebAuthnRoamingEnrollment,
  "mfa-webauthn-roaming-challenge": MfaWebAuthnRoamingChallenge,
  "mfa-webauthn-platform-enrollment": MfaWebAuthnPlatformEnrollment,
  "mfa-webauthn-platform-challenge": MfaWebAuthnPlatformChallenge,
  "mfa-webauthn-error": MfaWebAuthnError,
  "mfa-webauthn-enrollment-success": MfaWebAuthnEnrollmentSuccess,
  "mfa-webauthn-change-key-nickname": MfaWebAuthnChangeKeyNickname,
  "mfa-webauthn-not-available-error": MfaWebAuthnNotAvailableError,

  // Device code
  "device-code-activation": DeviceCodeActivation,
  "device-code-activation-allowed": DeviceCodeActivationAllowed,
  "device-code-activation-denied": DeviceCodeActivationDenied,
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
  const [screen, setScreen] = React.useState<string>("login-id");

  useEffect(() => {
    const current = getCurrentScreen();
    if (current) setScreen(current);
  }, []);

  const ScreenComponent = SCREEN_MAP[screen] ?? LoginId;

  return (
    <div className="min-h-screen app-container">
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-gray-400">
            Loading...
          </div>
        }
      >
        <ScreenComponent />
      </Suspense>
      <ExperimentDebugWidget />
    </div>
  );
};

export default App;
