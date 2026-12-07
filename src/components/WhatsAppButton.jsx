import BrandIcon from './BrandIcon';
import siteConfig from '../config/siteConfig.js';
import './WhatsAppButton.scss';

// Floating "Chat with us" button, configured in siteConfig.whatsapp
const WhatsAppButton = () => {
  const { number, message } = siteConfig.whatsapp || {};
  if (!number) return null;

  const href = `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
    >
      <BrandIcon name="whatsapp" size={26} />
      <span className="whatsapp-float-label" aria-hidden="true">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
