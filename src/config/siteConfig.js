// Site-wide settings for DevsCrew Inc.
// Change a value here and it updates everywhere it is used:
// index.html (title, description, favicon), Header, Footer and Contact page.
// Keep this file plain JS (no JSX/imports) — vite.config.js reads it too.

const siteConfig = {
  name: 'DevsCrew Inc.',

  // Browser tab title and search-engine description (injected into index.html)
  title: 'DevsCrew Inc - NetSuite, SuiteCommerce & Mobile App Development',
  description:
    'Expert NetSuite and SuiteCommerce implementation, customization, and integration, plus React Native and Flutter mobile apps for iOS and Android.',

  // Files in /public are served from the site root
  faviconUrl: '/favicon-32.png', // square 32x32 PNG for browser tabs
  appleTouchIconUrl: '/apple-touch-icon.png', // 180x180, used when saved to an iPhone home screen
  logo: {
    src: '/img/logo.webp',
    alt: 'DevsCrew Inc. Logo',
  },

  tagline:
    'Expert NetSuite and SuiteCommerce services, plus React Native and Flutter mobile apps for iOS and Android.',

  contact: {
    infoEmail: 'info@devscrewinc.com',
    contactEmail: 'info@devscrewinc.com',
    phone: {
      display: '+971 (056) 426-1606',
      href: '+971564261606', // digits only, used for tel: links
    },
    address: ['A2 Building', 'Silicon Oasis, Dubai, UAE'],
    businessHours: [
      { days: 'Monday - Friday', time: '9:00 AM - 6:00 PM EST' },
      { days: 'Saturday', time: '10:00 AM - 2:00 PM EST' },
      { days: 'Sunday', time: 'Closed' },
    ],
  },

  // Contact form delivery.
  // Without a key, "Send Message" opens the visitor's email app with the message filled in.
  // With a free Web3Forms key (https://web3forms.com — enter contactEmail, they email you the key),
  // messages are sent straight to your inbox. The key is safe to keep in front-end code.
  contactForm: {
    web3formsAccessKey: '',
  },

  // Floating "Chat with us" button on every page. Leave number empty to hide it.
  whatsapp: {
    number: '971564261606', // international format, digits only (no +, spaces or leading 0)
    message: "Hi DevsCrew, I'd like to discuss a project.",
  },

  // Footer social links. icon is one of: facebook, x, linkedin, instagram, whatsapp
  // (see components/BrandIcon.jsx). Leave url empty to hide an icon.
  social: [
    { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/crewdevs/' },
    { label: 'X (Twitter)', icon: 'x', url: '' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/devs-crew-inc' },
    { label: 'Instagram', icon: 'instagram', url: '' },
  ],
};

export default siteConfig;
