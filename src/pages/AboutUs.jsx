import { Award, Handshake, TrendingUp } from 'lucide-react';
import { PageHero, HeroImage, SectionHeading, ServiceCards, FeatureCards, CtaBanner } from '../components/PageSections';

const expertise = [
  {
    tag: 'ERP',
    title: 'NetSuite Implementation',
    description: 'End-to-end implementation of NetSuite ERP solutions tailored to your business needs.',
  },
  {
    tag: 'E-Commerce',
    title: 'SuiteCommerce Customization',
    description: 'Customized e-commerce storefronts that drive customer engagement and conversions.',
  },
  {
    tag: 'Mobile',
    title: 'Mobile Development',
    description: 'React Native and Flutter applications that connect your teams, customers, and business systems on iOS and Android.',
  },
  {
    tag: 'Automation',
    title: 'Integration Services',
    description: 'Seamless integration between NetSuite, SuiteCommerce, and third-party applications.',
  },
  {
    tag: 'Strategy',
    title: 'Consultation & Strategy',
    description: 'Strategic consulting to maximize your NetSuite investment and align with business goals.',
  },
  {
    tag: 'Support',
    title: 'Support & Maintenance',
    description: 'Ongoing optimization, monitoring, and troubleshooting so your platforms keep performing.',
  },
];

const reasons = [
  {
    icon: Award,
    title: 'Industry Recognition',
    text: 'Certified NetSuite professionals with a proven track record across industries.',
  },
  {
    icon: TrendingUp,
    title: 'Measurable Results',
    text: 'We deliver solutions that drive real business impact, not just new software.',
  },
  {
    icon: Handshake,
    title: 'Client-Centric Approach',
    text: 'Personalized services tailored to your specific needs, team, and goals.',
  },
];

const AboutUs = () => {
  return (
    <div className="home-page">
      <PageHero
        eyebrow="About DevsCrew Inc."
        title="Your partner for NetSuite, commerce, and mobile."
        lead="DevsCrew Inc. is a specialized consulting firm dedicated to helping businesses leverage the power of NetSuite ERP and SuiteCommerce platforms."
        text={[
          'With deep expertise in NetSuite implementation, customization, and integration services, we help organizations streamline operations, enhance customer experiences, and drive business growth through technology.',
          'Our team of certified NetSuite professionals brings years of experience across various industries to ensure your platform delivers maximum value.',
        ]}
        actions={[
          { to: '/contact', label: 'Schedule a Consultation' },
          { to: '/services', label: 'Our Services' },
        ]}
        visual={
          <HeroImage
            src="/img/home_hero_image.webp"
            alt="NetSuite and SuiteCommerce consulting: customization, implementation, and ERP solutions"
            width={1200}
            height={800}
          />
        }
      />

      <section className="section services-section">
        <div className="container">
          <SectionHeading
            subtitle="Our Expertise"
            title="Specialists in ERP, commerce, and mobile."
            text="Specializing in NetSuite ERP, SuiteCommerce, and mobile product development across multiple industries."
          />
          <ServiceCards items={expertise} />
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <SectionHeading
            align="center"
            subtitle="Why Choose Us"
            title="Technical depth with business focus."
            text="We combine technical expertise with business acumen to deliver solutions that drive real results."
          />
          <FeatureCards items={reasons} />
        </div>
      </section>

      <CtaBanner
        title="Let’s build what’s next, together."
        text="Tell us where your business is heading and we’ll help you get there with the right technology."
      />
    </div>
  );
};

export default AboutUs;
