export const site = {
  name: 'Calci4u',
  domain: 'calci4u.com',
  url: 'https://calci4u.com',
  tagline: 'Calculate Anything. Made Simple.',
  description:
    'Calci4u offers free, accurate and instant online calculators for finance, health, maths, business, education, conversions and everyday life.',
  email: 'support@calci4u.com',
  locale: 'en-IN',
  currencySymbol: '₹',
  currencyCode: 'INR',
  googleSiteVerification:
    process.env.PUBLIC_GOOGLE_SITE_VERIFICATION || 'gsc_calci4u_site_verification_token',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Calculators', href: '/calculators/' },
  { label: 'Categories', href: '/categories/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/support/contact-us/' },
];

export const legalNav: NavItem[] = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/support/contact-us/' },
  { label: 'Privacy Policy', href: '/legal/privacy-policy/' },
  { label: 'Terms of Use', href: '/legal/terms-of-use/' },
  { label: 'Disclaimer', href: '/legal/disclaimer/' },
];
