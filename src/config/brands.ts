export interface BrandConfig {
  id: string;
  appName: string;
  appSubtext?: string;
  siteUrl: string;
  // CSS color values
  primary: string;
  primaryHover: string;
  primaryFg: string;        // text on primary backgrounds
  primaryLight: string;     // very light tint for subtle backgrounds
  panelBg: string;          // left panel background
  panelText: string;        // left panel text color
  panelMuted: string;       // left panel secondary text / icon backgrounds
  // Feature copy for the left panel
  promoHeadline: string;
  promoSubline: string;
  promoBenefits: Array<{ title: string; body: string }>;
}

export const BRANDS: Record<string, BrandConfig> = {
  consumer: {
    id: 'consumer',
    appName: 'HotelZero',
    siteUrl: 'https://hotelzero.westondemos.co.uk',
    primary: '#3730A3',
    primaryHover: '#312E81',
    primaryFg: '#ffffff',
    primaryLight: '#EEF2FF',
    panelBg: '#3730A3',
    panelText: '#ffffff',
    panelMuted: 'rgba(255,255,255,0.15)',
    promoHeadline: 'Create a free account',
    promoSubline: 'Exclusive prices, easy booking management and a faster checkout experience.',
    promoBenefits: [
      { title: 'Faster Bookings', body: 'Save your details and preferences to book your next stay in just a few clicks.' },
      { title: 'Manage Your Stays', body: 'View all your upcoming and past bookings in one easy dashboard.' },
      { title: 'Unlock Member Deals', body: 'Get member-only prices and be first to know about special offers.' },
    ],
  },

  b2b: {
    id: 'b2b',
    appName: 'HotelZero',
    appSubtext: 'Business',
    siteUrl: 'https://b2b.hotelzero.westondemos.co.uk',
    primary: '#0891B2',
    primaryHover: '#0E7490',
    primaryFg: '#ffffff',
    primaryLight: '#CFFAFE',
    panelBg: '#0E4F5C',
    panelText: '#ffffff',
    panelMuted: 'rgba(255,255,255,0.15)',
    promoHeadline: 'Business Travel, Simplified',
    promoSubline: 'Centralised billing, team management and negotiated rates for your organisation.',
    promoBenefits: [
      { title: 'Centralised Billing', body: 'Consolidate all travel spend with one invoice per month for your finance team.' },
      { title: 'Team Management', body: 'Add travellers, set budgets, and approve bookings from a single dashboard.' },
      { title: 'Negotiated Rates', body: 'Access exclusive business rates and volume discounts across all properties.' },
    ],
  },
};

export const DEFAULT_BRAND = 'consumer';

export const B2B_CONNECTION = 'hotel-zero-b2b';
export const B2B_SIGNUP_URL = 'https://b2b.hotelzero.westondemos.co.uk/auth/register';

export function isB2BClient(): boolean {
  try {
    const ctx = (window as any).universal_login_context;
    return (ctx?.client?.name ?? '') === B2B_CONNECTION;
  } catch {
    return false;
  }
}

/**
 * Detects the active brand from the Auth0 ACUL context.
 * Falls back to 'consumer' if no match is found.
 */
export function detectBrand(): BrandConfig {
  try {
    const ctx = (window as any).universal_login_context;
    if (!ctx) return BRANDS[DEFAULT_BRAND];

    const clientName: string = ctx?.client?.name ?? '';
    const brandMeta: string = ctx?.client?.metadata?.brand ?? '';

    if (brandMeta && BRANDS[brandMeta]) return BRANDS[brandMeta];
    if (clientName.toLowerCase().includes('business') || clientName.toLowerCase().includes('b2b')) {
      return BRANDS.b2b;
    }
  } catch {
    // context not available (e.g. local dev)
  }
  return BRANDS[DEFAULT_BRAND];
}
