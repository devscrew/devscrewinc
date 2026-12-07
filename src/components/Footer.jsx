import { Link } from 'react-router-dom';
import './Footer.scss';
import BrandIcon from './BrandIcon';
import siteConfig from '../config/siteConfig.js';
import menuConfig from '../config/menuConfig.js';

const { name, tagline, contact, social } = siteConfig;
const { columns, legal } = menuConfig.footer;

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-grid">
          <div className="footer-column footer-about">
            <h3 className="footer-title">{name}</h3>
            <p className="footer-description">{tagline}</p>
            <div className="footer-social">
              {social
                .filter((item) => item.url)
                .map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    className="social-link"
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BrandIcon name={item.icon} size={18} />
                  </a>
                ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.heading} className="footer-column footer-links">
              <h4 className="footer-heading">{column.heading}</h4>
              <ul className="footer-list">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-column footer-contact">
            <h4 className="footer-heading">Contact</h4>
            <address className="footer-address">
              {contact.address.map((line) => (
                <p key={line} className="contact-info">{line}</p>
              ))}
              <p className="contact-info">
                <a href={`mailto:${contact.infoEmail}`} className="footer-link">{contact.infoEmail}</a>
              </p>
              <p className="contact-info">
                <a href={`tel:${contact.phone.href}`} className="footer-link">{contact.phone.display}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {new Date().getFullYear()} {name} All rights reserved.</p>
          {legal.length > 0 && (
            <div className="footer-legal">
              {legal.map((link) => (
                <Link key={link.path} to={link.path} className="legal-link">{link.label}</Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
