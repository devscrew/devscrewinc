import { PageHero, HeroPanel, SectionHeading, ServiceCards, ProcessSteps, FeatureCards, CtaBanner } from '../components/PageSections';

// ids match the menu links /suitecommerce/customization and /suitecommerce/development
const services = [
  {
    id: 'customization',
    tag: 'Customization',
    title: 'Storefront Customization',
    description: 'Customize SuiteCommerce storefronts to create unique shopping experiences that match your brand identity.',
  },
  {
    id: 'development',
    tag: 'Development',
    title: 'Extension & Theme Development',
    description: 'Custom SuiteCommerce extensions and themes built on the Extensibility API, so future upgrades stay simple.',
  },
  {
    tag: 'Merchandising',
    title: 'Product Display Optimization',
    description: 'Enhance product presentation with custom displays, advanced search functionality, and personalized recommendations.',
  },
  {
    tag: 'Conversion',
    title: 'Checkout Process Enhancement',
    description: 'Streamline checkout with customizable workflows that reduce cart abandonment and increase conversions.',
  },
  {
    tag: 'Experience',
    title: 'Responsive Design',
    description: 'Ensure your SuiteCommerce platform performs flawlessly across all devices and browsers.',
  },
  {
    tag: 'Performance',
    title: 'Speed & SEO Optimization',
    description: 'Faster pages and search-friendly storefronts that help customers find you and buy with confidence.',
  },
];

const steps = [
  { title: 'Audit & strategy', text: 'We review your current storefront, analytics, and goals to find the biggest wins.' },
  { title: 'Design', text: 'We shape the shopping journey and visual design around your brand and customers.' },
  { title: 'Build & integrate', text: 'We develop extensions and themes, fully connected to your NetSuite data.' },
  { title: 'Launch & optimize', text: 'We launch safely, then keep improving speed, search, and conversion.' },
];

const reasons = [
  {
    image: '/img/animated-suitecommerce.svg',
    title: 'Customization Expertise',
    text: 'We specialize in tailoring SuiteCommerce storefronts to match your brand identity while ensuring seamless integration with NetSuite ERP.',
  },
  {
    image: '/img/animated-implementation.svg',
    title: 'Implementation Services',
    text: 'Comprehensive implementation services ensuring your SuiteCommerce platform is set up for success from day one.',
  },
  {
    image: '/img/animated-support.svg',
    title: 'Ongoing Support & Maintenance',
    text: 'Continuous support and maintenance to keep your SuiteCommerce platform performing at its best.',
  },
];

const SuiteCommerce = () => {
  return (
    <div className="home-page">
      <PageHero
        eyebrow="SuiteCommerce Solutions"
        title="Storefronts that sell, connected to NetSuite."
        lead="DevsCrew Inc. specializes in customizing and enhancing SuiteCommerce storefronts to create unique shopping experiences."
        actions={[
          { to: '/contact', label: 'Schedule a Consultation' },
          { to: '/services', label: 'All Services' },
        ]}
        stats={[
          { value: 'Custom', label: 'storefront design' },
          { value: 'SCA', label: 'extensions & themes' },
          { value: 'Mobile', label: 'responsive by default' },
          { value: 'NetSuite', label: 'native integration' },
        ]}
        visual={
          <HeroPanel
            badges={['SuiteCommerce', 'Storefront']}
            title="Commerce that runs on your ERP."
            items={[
              { label: 'Product catalog', status: 'Synced' },
              { label: 'Checkout flow', status: 'Optimized' },
              { label: 'Real-time inventory', status: 'Live' },
              { label: 'Orders to NetSuite', status: 'Automated' },
            ]}
          />
        }
      />

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            subtitle="Our SuiteCommerce Solutions"
            title="Custom SuiteCommerce services."
            text="From customization to optimization, we create engaging shopping experiences that drive conversions and customer loyalty."
          />
          <ServiceCards items={services} />
        </div>
      </section>

      <section className="section performance-section">
        <div className="container">
          <SectionHeading align="center" subtitle="How We Deliver" title="From first audit to a faster store." />
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <SectionHeading
            align="center"
            subtitle="Why Choose Us"
            title="Why DevsCrew Inc.?"
            text="Our expertise in SuiteCommerce ensures your online store delivers exceptional customer experiences."
          />
          <FeatureCards items={reasons} />
        </div>
      </section>

      <CtaBanner
        title="Ready to transform your online store?"
        text="Let us help you maximize the value of your SuiteCommerce investment."
      />
    </div>
  );
};

export default SuiteCommerce;
