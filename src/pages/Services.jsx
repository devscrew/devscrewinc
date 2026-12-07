import { PageHero, HeroPanel, SectionHeading, ServiceCards, CtaBanner } from '../components/PageSections';
import './Services.scss';

const serviceAreas = [
  {
    tag: 'ERP',
    title: 'NetSuite ERP Solutions',
    description: 'Comprehensive implementation, customization, integration, and support for NetSuite ERP systems.',
    to: '/netsuite',
  },
  {
    tag: 'E-Commerce',
    title: 'SuiteCommerce Solutions',
    description: 'Custom storefronts, extensions, and optimization for SuiteCommerce platforms.',
    to: '/suitecommerce',
  },
  {
    tag: 'Mobile',
    title: 'Mobile Development',
    description: 'React Native and Flutter apps for iOS and Android that keep your customers and teams connected.',
    to: '/mobile-development',
  },
];

const allServices = [
  {
    tag: 'ERP',
    title: 'NetSuite Implementation',
    description: 'End-to-end implementation of NetSuite ERP solutions tailored to your business needs, ensuring seamless integration with existing systems.',
  },
  {
    tag: 'E-Commerce',
    title: 'SuiteCommerce Customization',
    description: 'Customize and enhance SuiteCommerce storefronts to create unique shopping experiences that drive conversions and customer engagement.',
  },
  {
    tag: 'Mobile',
    title: 'React Native Mobile Apps',
    description: 'Reliable iOS and Android experiences from one maintainable React Native codebase, connected to the systems your business already uses.',
  },
  {
    tag: 'Mobile',
    title: 'Flutter Mobile Apps',
    description: 'Design-led, pixel-perfect iOS and Android apps from a single Flutter codebase, with smooth animations and a consistent brand on every device.',
  },
  {
    tag: 'Strategy',
    title: 'Consultation & Strategy',
    description: 'Strategic consulting to help you maximize the value of your NetSuite investment and align technology with business goals.',
  },
  {
    tag: 'Automation',
    title: 'Integration Services',
    description: 'Seamless integration between NetSuite, SuiteCommerce, and third-party applications to create a unified digital ecosystem.',
  },
  {
    tag: 'Support',
    title: 'Ongoing Support & Maintenance',
    description: 'Comprehensive support and maintenance services to ensure the long-term success of your NetSuite and SuiteCommerce platforms.',
  },
  {
    tag: 'Enablement',
    title: 'Training & Knowledge Transfer',
    description: 'Training programs for your team so they can use NetSuite and SuiteCommerce effectively and confidently.',
  },
];

const Services = () => {
  return (
    <div className="home-page">
      <PageHero
        eyebrow="Our Services"
        title="Technology services that move your business forward."
        lead="Comprehensive NetSuite, SuiteCommerce, and mobile app solutions tailored to your business needs."
        actions={[
          { to: '/contact', label: 'Schedule a Consultation' },
          { to: '/about', label: 'About DevsCrew' },
        ]}
        stats={[
          { value: 'ERP', label: 'NetSuite solutions' },
          { value: 'Commerce', label: 'SuiteCommerce storefronts' },
          { value: 'Mobile', label: 'React Native & Flutter' },
          { value: '24/7', label: 'operational support' },
        ]}
        visual={
          <HeroPanel
            badges={['NetSuite', 'SuiteCommerce', 'Mobile']}
            title="One team across ERP, commerce, and mobile."
            items={[
              { label: 'NetSuite ERP', status: 'Implement' },
              { label: 'SuiteCommerce storefronts', status: 'Customize' },
              { label: 'React Native & Flutter apps', status: 'Build' },
              { label: 'Systems integration', status: 'Connect' },
            ]}
          />
        }
      />

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            subtitle="Service Areas"
            title="Three ways we help you grow."
            text="Choose an area to see what we deliver and how we work."
          />
          <ServiceCards items={serviceAreas} />
        </div>
      </section>

      <section className="section performance-section">
        <div className="container">
          <SectionHeading
            align="center"
            subtitle="Everything We Deliver"
            title="NetSuite, SuiteCommerce & mobile solutions."
            text="We provide comprehensive services to help you get the most from your NetSuite, SuiteCommerce, and mobile investments."
          />
          <ServiceCards items={allServices} columns={4} />
        </div>
      </section>

      <CtaBanner
        title="Ready to transform your business?"
        text="Let us help you maximize the value of your NetSuite, SuiteCommerce, and mobile investments."
      />
    </div>
  );
};

export default Services;
