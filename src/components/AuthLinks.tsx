import React from 'react';

type AuthLinksProps = {
  resetPasswordLink?: string;
  resetPasswordText?: string;
};

export const AuthLinks: React.FC<AuthLinksProps> = ({ resetPasswordLink, resetPasswordText }) => (
  <div className="mb-4">
    <a
      href={resetPasswordLink}
      className="text-sm font-semibold hover:underline"
      style={{ color: 'var(--brand-primary)' }}
    >
      {resetPasswordText ?? 'Forgotten Password'}
    </a>
  </div>
);
