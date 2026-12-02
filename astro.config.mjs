import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://calci4u.com',
  trailingSlash: 'always',
  integrations:
    [sitemap({})],
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    '/calculators/finance/': '/categories/finance/',
    '/calculators/health/': '/categories/health-fitness/',
    '/calculators/health-fitness/': '/categories/health-fitness/',
    '/calculators/mathematics/': '/categories/mathematics/',
    '/calculators/age-date/': '/categories/age-date/',
    '/calculators/business/': '/categories/business/',
    '/calculators/conversion/': '/categories/conversions/',
    '/calculators/conversions/': '/categories/conversions/',
    '/categories/health/': '/categories/health-fitness/',
    '/categories/conversion/': '/categories/conversions/',
    '/calculators/education/': '/categories/education/',
    '/calculators/everyday-life/': '/categories/everyday-life/',
    '/calculators/days-between-dates-calculator/': '/calculators/date-difference-calculator/',
    '/calculators/hours-calculator/': '/hour-calculator/',
    '/calculators/markup-calculator/': '/calculators/profit-margin-calculator/',
    '/calculators/tax-calculator/': '/calculators/income-tax-calculator/',
    '/contact/': '/support/contact-us/',
    '/contact-us/': '/support/contact-us/',
    '/privacy/': '/legal/privacy-policy/',
    '/privacy-policy/': '/legal/privacy-policy/',
    '/terms/': '/legal/terms-of-use/',
    '/terms-of-use/': '/legal/terms-of-use/',
    '/disclaimer/': '/legal/disclaimer/',
    '/help/': '/support/help-center/',
    '/help-center/': '/support/help-center/',
  }
});
