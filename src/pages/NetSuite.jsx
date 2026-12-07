import { PageHero, HeroPanel, SectionHeading, ServiceCards, ProcessSteps, FeatureCards, CtaBanner } from '../components/PageSections';
import './NetSuite.scss';

// ids match the menu links /netsuite/implementation, /customization and /integration
const services = [
  {
    id: 'implementation',
    tag: 'Implementation',
    title: 'ERP Implementation',
    description: 'End-to-end NetSuite rollouts planned around your workflows, reporting needs, and go-live timeline.',
  },
  {
    id: 'customization',
    tag: 'Customization',
    title: 'Customization & Configuration',
    description: 'Custom configuration, workflows, and SuiteScript development that fit NetSuite to your specific business processes.',
  },
  {
    tag: 'Data',
    title: 'Data Migration',
    description: 'Seamless data migration from legacy systems to NetSuite with full data integrity and minimal business disruption.',
  },
  {
    id: 'integration',
    tag: 'Integration',
    title: 'Integration Services',
    description: 'Connect NetSuite with CRMs, e-commerce, payment, and logistics platforms to create one unified digital ecosystem.',
  },
  {
    tag: 'Support',
    title: 'Support & Optimization',
    description: 'Ongoing administration, enhancements, and performance tuning so NetSuite keeps pace with your business.',
  },
  {
    tag: 'Enablement',
    title: 'Training & Enablement',
    description: 'Role-based training and documentation that help your team work confidently in NetSuite from day one.',
  },
];

const steps = [
  { title: 'Discovery & scoping', text: 'We map your processes, data, and reporting needs, then agree a clear scope and timeline.' },
  { title: 'Configure & migrate', text: 'We configure NetSuite, build customizations, and migrate clean, validated data.' },
  { title: 'Test & train', text: 'Your team tests real scenarios and gets hands-on training before anything goes live.' },
  { title: 'Go-live & support', text: 'We stay with you through go-live and beyond, refining the system as you grow.' },
];

const reasons = [
  {
    image: '/img/animated-certified.svg',
    title: 'NetSuite Certified Experts',
    text: 'Our team holds multiple NetSuite certifications including Implementation Specialist, Systems Administrator, and Developer credentials.',
  },
  {
    image: '/img/animated-implementation.svg',
    title: 'Proven Implementation Method',
    text: 'A structured approach that ensures a smooth transition with minimal disruption to your business operations.',
  },
  {
    image: '/img/animated-support.svg',
    title: 'Ongoing Support & Maintenance',
    text: 'Comprehensive support and maintenance services to ensure the long-term success of your NetSuite platform.',
  },
];

const NetSuite = () => {
  return (
    <div className="home-page">
      <PageHero
        eyebrow="NetSuite ERP Solutions"
        title="NetSuite, implemented around the way you work."
        lead="DevsCrew Inc. delivers comprehensive NetSuite ERP implementation, customization, and integration services tailored to your business needs."
        actions={[
          { to: '/contact', label: 'Schedule a Consultation' },
          { to: '/services', label: 'All Services' },
        ]}
        stats={[
          { value: 'ERP', label: 'end-to-end implementation' },
          { value: 'Custom', label: 'SuiteScript & workflows' },
          { value: 'APIs', label: 'connected systems' },
          { value: '24/7', label: 'operational support' },
        ]}
        visual={
          <HeroPanel
            badges={['NetSuite', 'ERP']}
            title="One system for your whole operation."
            items={[
              { label: 'Financials & accounting', status: 'Live' },
              { label: 'Inventory & warehouse', status: 'Synced' },
              { label: 'Order to cash', status: 'Automated' },
              { label: 'Real-time reporting', status: 'Live' },
            ]}
          />
        }
      />

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            subtitle="Our NetSuite Solutions"
            title="Comprehensive NetSuite services."
            text="From implementation to ongoing support, we provide end-to-end NetSuite solutions that drive business growth."
          />
          <ServiceCards items={services} />
        </div>
      </section>

      <section className="section performance-section">
        <div className="container">
          <SectionHeading align="center" subtitle="How We Deliver" title="A clear path from kickoff to go-live." />
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <SectionHeading
            align="center"
            subtitle="Why Choose Us"
            title="Why DevsCrew Inc.?"
            text="Our team of certified NetSuite professionals brings years of experience across various industries."
          />
          <FeatureCards items={reasons} />
        </div>
      </section>

      <CtaBanner
        title="Ready to transform your business?"
        text="Let us help you maximize the value of your NetSuite investment."
      />
    </div>
  );
};

export default NetSuite;
