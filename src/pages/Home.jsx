import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleCheck, Smartphone, TrendingUp } from 'lucide-react';
import './Home.scss';
import Modal from '../components/Modal';

const Home = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const services = [
    {
      title: 'NetSuite Implementation',
      description: 'End-to-end ERP implementation designed around your workflows, reporting needs, and growth goals.',
      tag: 'ERP'
    },
    {
      title: 'SuiteCommerce Customization',
      description: 'High-converting storefront experiences tailored to your brand, product strategy, and customer journeys.',
      tag: 'E-Commerce'
    },
    {
      title: 'React Native Apps',
      description: 'Cross-platform iOS and Android apps in TypeScript that share logic with your web products and ship updates fast.',
      tag: 'Mobile'
    },
    {
      title: 'Flutter Apps',
      description: 'Pixel-perfect, animation-rich iOS and Android apps built in Dart from a single codebase.',
      tag: 'Mobile'
    },
    {
      title: 'Consultation & Strategy',
      description: 'Business-focused guidance that aligns platform architecture with real operational outcomes.',
      tag: 'Strategy'
    },
    {
      title: 'Integration Services',
      description: 'Connect NetSuite, SuiteCommerce, CRMs, and operational tools into one seamless digital ecosystem.',
      tag: 'Automation'
    },
    {
      title: 'Support & Maintenance',
      description: 'Ongoing optimization, monitoring, and troubleshooting so your platform keeps performing.',
      tag: 'Support'
    },
    {
      title: 'Training & Knowledge Transfer',
      description: 'Hands-on enablement that empowers internal teams to operate confidently from day one.',
      tag: 'Enablement'
    }
  ];

  const trustStats = [
    { value: '6+', label: 'ERP rollouts' },
    { value: '15+', label: 'platform launches' },
    { value: '99%', label: 'client retention' },
    { value: '24/7', label: 'operational support' }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      text: 'We map your operations, bottlenecks, and commercial goals before touching implementation.'
    },
    {
      number: '02',
      title: 'Design',
      text: 'We shape workflows, architecture, and user journeys around both efficiency and scale.'
    },
    {
      number: '03',
      title: 'Build',
      text: 'Our team configures, customizes, and integrates the stack that fits your business model.'
    },
    {
      number: '04',
      title: 'Optimize',
      text: 'We monitor results, refine performance, and support continuous digital growth.'
    }
  ];

  const features = [
    {
      title: 'NetSuite Certified Experts',
      icon: '/img/animated-shield.svg',
      summary: 'Our team brings deep ERP knowledge, practical implementation experience, and a strong delivery mindset.',
      content: 'At DevsCrew Inc., we pride ourselves on having a team of highly qualified NetSuite certified professionals who possess extensive expertise in ERP implementation and customization. Our certified experts hold multiple NetSuite certifications including NetSuite Certified Implementation Specialist, NetSuite Certified Systems Administrator, and NetSuite Certified Developer credentials. These certifications validate our team\'s deep understanding of NetSuite\'s complex architecture and their ability to deliver robust solutions tailored to your specific business requirements. With years of hands-on experience across various industries, our certified professionals understand the nuances of implementing NetSuite ERP systems that seamlessly integrate with existing business processes, ensuring optimal performance and maximum ROI for your organization. We stay current with NetSuite\'s latest updates and features, providing you with cutting-edge solutions that keep your business competitive in an ever-evolving digital landscape.'
    },
    {
      title: 'SuiteCommerce Customization',
      icon: '/img/animated-cart.svg',
      summary: 'We design storefronts that feel premium, convert consistently, and align with your customer experience goals.',
      content: 'Our SuiteCommerce customization services are designed to create unique, engaging shopping experiences that drive conversions and customer loyalty. We specialize in tailoring SuiteCommerce storefronts to match your brand identity while ensuring seamless integration with your existing NetSuite ERP system. Our team of expert developers and designers work closely with you to understand your business objectives and translate them into compelling digital experiences. Whether you need custom product displays, personalized shopping journeys, advanced search functionality, or sophisticated checkout processes, our customization capabilities allow us to build a storefront that truly represents your brand values. We leverage modern web technologies and responsive design principles to ensure your online store performs flawlessly across all devices and browsers. Our approach focuses on scalability and maintainability, so as your business grows, your SuiteCommerce platform can evolve with your needs without requiring complete rework or expensive overhauls.'
    },
    {
      title: 'Implementation Services',
      icon: '/img/animated-gear.svg',
      summary: 'From planning to rollout, we manage complexity so your team can focus on growth.',
      content: 'Our comprehensive NetSuite ERP implementation services ensure a smooth, efficient transition to your new system with minimal disruption to your business operations. We follow industry best practices and proven methodologies to deliver successful implementations tailored specifically to your organization\'s unique requirements. Our implementation process begins with detailed analysis of your current business processes and pain points, followed by careful planning and configuration of the NetSuite system to match your operational needs. We provide end-to-end support throughout the entire implementation lifecycle, including data migration, system configuration, user training, and post-implementation support. Our experienced project managers coordinate all aspects of the implementation, ensuring that timelines are met, budgets are respected, and quality standards are maintained. We work closely with your team to understand your business objectives and translate them into technical solutions that drive measurable results. With our proven track record of successful implementations across diverse industries, we guarantee a robust, scalable ERP system that will serve as the foundation for your long-term business success.'
    },
    {
      title: 'Consultation & Strategy',
      icon: '/img/animated-meeting.svg',
      summary: 'We guide digital decisions with clarity, measurable ROI, and execution-ready recommendations.',
      content: 'Our strategic consulting services provide you with expert guidance to maximize the value of your NetSuite investment and align technology solutions with your business objectives. We begin by conducting comprehensive assessments of your current systems, processes, and challenges to develop a clear understanding of your unique requirements. Our experienced consultants work closely with your leadership team to identify opportunities for improvement and create actionable strategies that leverage NetSuite\'s capabilities effectively. Whether you\'re looking to optimize existing processes, implement new features, or plan for future growth, our consultation services ensure that every technology decision supports your broader business goals. We provide ongoing support through regular strategy reviews, performance monitoring, and recommendations for continuous improvement. Our approach combines deep technical expertise with business acumen, enabling us to deliver solutions that not only solve immediate challenges but also position your organization for sustained success in the digital economy. With our strategic guidance, you can confidently navigate complex ERP implementations and realize maximum return on investment.'
    }
  ];

  const openModal = (feature) => {
    setSelectedFeature(feature);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="home-page">
      <section className="page-hero">
        <div className="container hero-grid">
          <div className="hero-content-wrapper">
            <span className="eyebrow">DevsCrew Inc. • Product Engineering & ERP Solutions</span>
            <h1 className="section-title">We build digital systems that help businesses grow.</h1>
            <p className="hero-description mb-4">
              DevsCrew combines company-grade delivery with portfolio-level creativity — helping brands modernize operations,
              elevate commerce, and launch digital experiences that actually perform.
            </p>
            <p className="mb-4">
              From NetSuite implementations and SuiteCommerce experiences to React Native and Flutter mobile apps, we turn business needs
              into practical technology that scales with your next stage of growth.
            </p>

            <div className="cta-button">
              <Link to="/contact" className="btn btn-primary">Schedule a Consultation</Link>
              <Link to="/services" className="btn btn-secondary">Explore Services</Link>
            </div>

            <div className="hero-stats">
              {trustStats.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual hero-visual--dashboard" aria-hidden="true">
            <div className="visual-card main-card">
              <div className="visual-topbar">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span className="visual-topbar-title">Operations overview</span>
                <span className="visual-live"><span className="visual-live-dot" />Live</span>
              </div>

              <div className="visual-content">
                <div className="badge-row">
                  <span className="mini-badge">NetSuite</span>
                  <span className="mini-badge light">SuiteCommerce</span>
                  <span className="mini-badge mint">Mobile</span>
                </div>

                <h3>Business systems, reimagined for momentum.</h3>

                <div className="progress-panel">
                  <div className="progress-labels">
                    <span>Delivery health</span>
                    <strong>92%</strong>
                  </div>
                  <div className="progress-track">
                    <span className="progress-fill" />
                  </div>
                </div>

                <div className="chart-panel">
                  <div className="chart-head">
                    <span>Orders processed</span>
                    <small>Last 7 days</small>
                  </div>
                  <svg className="chart-line" viewBox="0 0 300 72" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f97316" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 60 C 28 56, 44 42, 72 45 S 118 32, 148 35 S 196 16, 224 21 S 272 9, 300 6 L 300 72 L 0 72 Z"
                      fill="url(#heroChartFill)"
                    />
                    <path
                      d="M0 60 C 28 56, 44 42, 72 45 S 118 32, 148 35 S 196 16, 224 21 S 272 9, 300 6"
                      fill="none"
                      stroke="#fb923c"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                <div className="insight-grid">
                  {[
                    { label: 'Operations', value: '+38%' },
                    { label: 'Sales flow', value: '+27%' },
                    { label: 'Efficiency', value: '+41%' },
                  ].map((insight) => (
                    <div key={insight.label}>
                      <small>{insight.label}</small>
                      <strong>
                        {insight.value}
                        <TrendingUp size={14} strokeWidth={2.5} className="insight-trend" />
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating notifications sit on the card's edges, clear of its content */}
            <div className="floating-toast floating-toast--top">
              <span className="floating-toast-icon floating-toast-icon--green"><CircleCheck size={18} /></span>
              <span className="floating-toast-text">
                <strong>Order synced to NetSuite</strong>
                <small>Just now</small>
              </span>
            </div>
            <div className="floating-toast floating-toast--bottom">
              <span className="floating-toast-icon floating-toast-icon--blue"><Smartphone size={18} /></span>
              <span className="floating-toast-text">
                <strong>Mobile app updated</strong>
                <small>iOS &amp; Android</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-strip">
        <div className="container brand-strip-inner">
          <span>NetSuite</span>
          <span>SuiteCommerce</span>
          <span>ERP Strategy</span>
          <span>React Native</span>
          <span>Flutter</span>
          <span>Business Integrations</span>
          <span>Digital Transformation</span>
        </div>
      </section>

      <section className="section mobile-app-section">
        <div className="container mobile-app-grid">
          <div className="mobile-app-copy">
            <p className="section-subtitle">MOBILE-FIRST DELIVERY</p>
            <h2 className="section-title">Built for the way teams operate on the go.</h2>
            <p>
              We don’t just build websites and ERP systems — we shape mobile experiences that keep your users connected,
              informed, and productive anywhere they are, built with React Native or Flutter for iOS and Android.
            </p>
            <ul className="feature-list">
              <li>Responsive business dashboards that work across devices</li>
              <li>Mobile-ready workflows for approvals, reporting, and inventory</li>
              <li>Custom app experiences that complement your ERP and commerce stack</li>
              <li>One codebase for iOS and Android with React Native or Flutter</li>
            </ul>
            <Link to="/mobile-development" className="btn btn-primary mobile-app-link">Explore Mobile Development</Link>
          </div>

          <div className="phone-stage" aria-label="Mobile app interface preview">
            <div className="phone-shell">
              <div className="phone-notch" />
              <div className="phone-screen">
                <div className="phone-header">
                  <span>9:41</span>
                  <span>● ● ●</span>
                </div>

                <div className="app-card hero-card">
                  <small>Today</small>
                  <strong>Operations</strong>
                  <div className="mini-bars">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="app-card quick-actions">
                  <div>
                    <span>Orders</span>
                    <strong>214</strong>
                  </div>
                  <div>
                    <span>Revenue</span>
                    <strong>$12.4k</strong>
                  </div>
                </div>

                <div className="app-list">
                  <div className="app-row">
                    <div className="dot red" />
                    <div>
                      <strong>New orders</strong>
                      <small>12 pending</small>
                    </div>
                  </div>
                  <div className="app-row">
                    <div className="dot green" />
                    <div>
                      <strong>Inventory</strong>
                      <small>94% in stock</small>
                    </div>
                  </div>
                  <div className="app-row">
                    <div className="dot yellow" />
                    <div>
                      <strong>Tasks</strong>
                      <small>4 follow-ups</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div className="section-heading-copy">
              <p className="section-subtitle">OUR SERVICES</p>
              <p>
                We help businesses modernize the systems behind their operations and customer experience with practical, high-impact delivery.
              </p>
            </div>
            <h2 className="section-title">Solutions built for growth, clarity, and scale.</h2>
          </div>

          <div className="grid services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <span className="service-tag">{service.tag}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section performance-section">
        <div className="container">
          <div className="section-heading section-heading--centered section-heading--centered-approach">
            <p className="section-subtitle">OUR APPROACH</p>
            <h2 className="section-title">From strategy to execution, we keep momentum intact.</h2>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <div key={step.number} className="process-card">
                <span className="process-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <div className="section-heading section-heading--centered">
            <p className="section-subtitle">WHY CHOOSE US</p>
          </div>

          <div className="grid features-grid">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                onClick={(e) => {
                  e.stopPropagation();
                  openModal(feature);
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="feature-icon">
                  <img src={feature.icon} alt={feature.title} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section showcase-section">
        <div className="container">
          <div className="showcase-card">
            <div className="showcase-copy">
              <p className="section-subtitle">PORTFOLIO + COMPANY</p>
              <h2 className="section-title">Execution that feels as polished as the brand behind it.</h2>
              <p>
                We combine thoughtful design, business strategy, and technical execution so the experience feels premium without losing
                operational depth.
              </p>
              <Link to="/contact" className="btn btn-primary">Let’s talk</Link>
            </div>

            <div className="showcase-metrics">
              <div className="metric-card">
                <strong>40%</strong>
                <span>greater process efficiency</span>
              </div>
              <div className="metric-card">
                <strong>2x</strong>
                <span>faster operational visibility</span>
              </div>
              <div className="metric-card">
                <strong>1 team</strong>
                <span>aligned across ERP and commerce</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="cta-content text-center">
          <h2 className="section-title">Ready to transform your business?</h2>
          <p className="mb-4">
            Whether you need deeper NetSuite capability or a smarter digital storefront, DevsCrew is ready to help you move forward.
          </p>
          <div className="cta-button">
            <Link to="/contact" className="btn btn-secondary">Schedule a Consultation</Link>
          </div>
        </div>
      </section>

      <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedFeature?.title || ''}>
        {selectedFeature && <p>{selectedFeature.content}</p>}
      </Modal>
    </div>
  );
};

export default Home;