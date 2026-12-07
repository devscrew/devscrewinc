import { useState } from 'react';
import './Contact.scss';
import siteConfig from '../config/siteConfig.js';

const { contact, contactForm } = siteConfig;

const serviceOptions = [
  { value: 'netsuite-implementation', label: 'NetSuite Implementation' },
  { value: 'suitecommerce', label: 'SuiteCommerce Customization' },
  { value: 'react-native', label: 'React Native Mobile App' },
  { value: 'flutter', label: 'Flutter Mobile App' },
  { value: 'integration', label: 'Integration Services' },
  { value: 'consultation', label: 'Consultation & Strategy' },
  { value: 'support', label: 'Support & Maintenance' },
  { value: 'other', label: 'Other' },
];

const emptyForm = { name: '', email: '', phone: '', service: '', subject: '', message: '', botcheck: '' };

// status: idle | sending | sent | mailto | error
const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const serviceLabel = serviceOptions.find((option) => option.value === form.service)?.label || 'Not specified';
  const emailSubject = `Website enquiry: ${form.subject || serviceLabel} (${form.name})`;

  // Used when no form service is configured, and as a fallback if sending fails
  const mailtoHref = () => {
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || '-'}`,
      `Service: ${serviceLabel}`,
      '',
      form.message,
    ].join('\n');
    return `mailto:${contact.contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return; // hidden field only bots fill in

    if (!contactForm.web3formsAccessKey) {
      window.location.href = mailtoHref();
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactForm.web3formsAccessKey,
          subject: emailSubject,
          from_name: `${siteConfig.name} website`,
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: serviceLabel,
          message: form.message,
        }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      setForm(emptyForm);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="container contact-container">
      <section className="section contact-section">
        <div className="text-center mb-8">
          <p className="section-subtitle">GET IN TOUCH</p>
          <h1 className="section-title">Let's Discuss Your Project</h1>
          <p className="mb-4">Ready to transform your business with NetSuite, SuiteCommerce, or a New Mobile App? Contact us today for a consultation.</p>
        </div>

        <div className="grid contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <h2 className="section-title">Contact Information</h2>

              <div className="contact-details mb-6">
                <h3>Get in Touch</h3>
                <div className="contact-item">
                  <p className="contact-label">Email</p>
                  <a href={`mailto:${contact.contactEmail}`} className="contact-link">{contact.contactEmail}</a>
                </div>
                <div className="contact-item">
                  <p className="contact-label">Phone</p>
                  <a href={`tel:${contact.phone.href}`} className="contact-link">{contact.phone.display}</a>
                </div>
                <div className="contact-item">
                  <p className="contact-label">Location</p>
                  <p className="contact-text">{contact.address.join(', ')}</p>
                </div>
              </div>

              <div className="business-hours mb-6">
                <h3>Business Hours</h3>
                {contact.businessHours.map((item) => (
                  <div key={item.days} className="hours-item">
                    <span className="days">{item.days}</span>
                    <span className="time">{item.time}</span>
                  </div>
                ))}
              </div>

              <div className="services-list">
                <h3>Our Services</h3>
                <ul className="services-list-items">
                  <li className="service-item">• NetSuite Implementation</li>
                  <li className="service-item">• SuiteCommerce Customization</li>
                  <li className="service-item">• Mobile Apps (React Native &amp; Flutter)</li>
                  <li className="service-item">• Integration Services</li>
                  <li className="service-item">• Consultation & Strategy</li>
                  <li className="service-item">• Ongoing Support & Maintenance</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <div className="form-card">
              <h2 className="section-title">Send us a Message</h2>

              <p className="form-description mb-4">
                Tell us about your project and we'll get back to you within 24 hours.
              </p>

              {status === 'sent' ? (
                <div className="form-status form-status--success" role="status">
                  <strong>Thank you, your message has been sent.</strong>
                  <p>We'll get back to you within 24 hours.</p>
                  <button type="button" className="form-status-reset" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form-elements" onSubmit={handleSubmit}>
                  {/* Spam trap: hidden from people, filled in by bots */}
                  <input
                    type="text"
                    name="botcheck"
                    value={form.botcheck}
                    onChange={handleChange}
                    className="form-botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="form-input"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className="form-input"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="form-input"
                      autoComplete="tel"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Interested In</label>
                    <select id="service" name="service" value={form.service} onChange={handleChange} className="form-input">
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Briefly describe your project"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Your Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project requirements..."
                      rows="5"
                      className="form-textarea"
                      required
                    ></textarea>
                  </div>

                  {status === 'mailto' && (
                    <p className="form-status form-status--info" role="status">
                      Your email app should open with your message ready to send. If it doesn't, email us at{' '}
                      <a href={`mailto:${contact.contactEmail}`}>{contact.contactEmail}</a>.
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="form-status form-status--error" role="alert">
                      Sorry, your message couldn't be sent. Please try again, or{' '}
                      <a href={mailtoHref()}>send it by email instead</a>.
                    </p>
                  )}

                  <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
