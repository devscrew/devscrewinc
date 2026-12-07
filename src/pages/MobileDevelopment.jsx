import { Link } from 'react-router-dom';
import './MobileDevelopment.scss';

const frameworks = [
  {
    id: 'react-native',
    label: 'React Native',
    title: 'React Native apps',
    description:
      'Native iOS and Android apps written in TypeScript. Ideal when you already have a React web product or want to share business logic between web and mobile.',
    bestFor: [
      'Teams with existing React or JavaScript products',
      'Sharing logic and APIs between web and mobile',
      'Fast iteration with over-the-air updates via Expo',
    ],
    stack: ['TypeScript', 'Expo', 'React Navigation', 'Redux / Zustand'],
  },
  {
    id: 'flutter',
    label: 'Flutter',
    title: 'Flutter apps',
    description:
      'Pixel-perfect iOS and Android apps built in Dart. Flutter draws every pixel itself, so your brand looks identical on every device with smooth, rich animations.',
    bestFor: [
      'Brand-heavy, highly custom interfaces',
      'Animation-rich and design-led experiences',
      'One codebase that can also reach web and desktop',
    ],
    stack: ['Dart', 'Riverpod / Bloc', 'Firebase', 'Material & Cupertino'],
  },
];

const comparison = [
  { label: 'Language', reactNative: 'JavaScript / TypeScript', flutter: 'Dart' },
  { label: 'User interface', reactNative: 'Real native iOS and Android components', flutter: 'Own rendering engine, same look on every device' },
  { label: 'Code sharing with web', reactNative: 'Strong, especially with React web apps', flutter: 'Possible with Flutter Web' },
  { label: 'Great choice when', reactNative: 'You have a React team or web product', flutter: 'Custom design and animation are the priority' },
];

// Menu links /mobile-development/react-native, /flutter and /mobile-experiences
// scroll to the matching id below (handled by components/ScrollManager.jsx).
const MobileDevelopment = () => {
  return (
    <div className="mobile-development-page">
      <section className="mobile-development-hero">
        <div className="container mobile-development-hero-grid">
          <div>
            <p className="section-subtitle">MOBILE DEVELOPMENT</p>
            <h1 className="section-title">Mobile products that move with your business.</h1>
            <p className="mobile-development-lead">
              We design and build React Native and Flutter applications that give customers and teams a faster, more useful way to work
              with your business, on iOS and Android from a single codebase.
            </p>
            <ul className="mobile-development-chips" aria-label="Technologies we use">
              <li>React Native</li>
              <li>Flutter</li>
              <li>iOS</li>
              <li>Android</li>
            </ul>
            <Link to="/contact" className="btn btn-primary">Discuss Your App</Link>
          </div>

          <div className="mobile-development-preview" aria-label="Mobile operations app preview">
            <div className="mobile-development-preview-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="mobile-development-screen">
              <div className="mobile-development-screen-top">
                <span>Today</span>
                <strong>Operations</strong>
              </div>
              <div className="mobile-development-stat">
                <small>Connected workflows</small>
                <strong>92%</strong>
                <div><span /></div>
              </div>
              <div className="mobile-development-list">
                <div><span className="status-dot status-dot--green" /><b>Orders</b><strong>214</strong></div>
                <div><span className="status-dot status-dot--blue" /><b>Inventory</b><strong>94%</strong></div>
                <div><span className="status-dot status-dot--orange" /><b>Tasks</b><strong>04</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="mobile-experiences" className="section mobile-development-services">
        <div className="container">
          <div className="mobile-development-heading">
            <p className="section-subtitle">OUR MOBILE EXPERTISE</p>
            <h2 className="section-title">One app experience, connected to the systems behind it.</h2>
          </div>

          <div className="grid mobile-development-grid">
            <article className="mobile-development-card">
              <span>01</span>
              <h3>Cross-platform apps</h3>
              <p>Build polished iOS and Android experiences from one maintainable React Native or Flutter codebase without compromising on quality.</p>
            </article>
            <article className="mobile-development-card">
              <span>02</span>
              <h3>Business workflows</h3>
              <p>Bring approvals, dashboards, inventory, orders, and field operations into a mobile experience your team will use.</p>
            </article>
            <article className="mobile-development-card">
              <span>03</span>
              <h3>ERP and API integration</h3>
              <p>Connect your app to NetSuite, SuiteCommerce, CRMs, and the services that keep your operation moving.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section mobile-development-frameworks">
        <div className="container">
          <div className="mobile-development-heading">
            <p className="section-subtitle">REACT NATIVE &amp; FLUTTER</p>
            <h2 className="section-title">Two proven frameworks. We pick the right one for you.</h2>
          </div>

          <div className="mobile-development-framework-grid">
            {frameworks.map((framework) => (
              <article key={framework.id} id={framework.id} className="mobile-development-framework">
                <span className="mobile-development-framework-label">{framework.label}</span>
                <h3>{framework.title}</h3>
                <p>{framework.description}</p>

                <h4>Best for</h4>
                <ul className="mobile-development-best-for">
                  {framework.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul className="mobile-development-stack" aria-label={`${framework.label} tools`}>
                  {framework.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mobile-development-compare">
            <h3>React Native or Flutter?</h3>
            <div className="mobile-development-table-wrap">
              <table className="mobile-development-table">
                <thead>
                  <tr>
                    <th scope="col"><span className="visually-hidden">Comparison</span></th>
                    <th scope="col">React Native</th>
                    <th scope="col">Flutter</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.reactNative}</td>
                      <td>{row.flutter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mobile-development-compare-note">
              Not sure yet? We review your product, team, and roadmap and recommend the framework that fits, before any code is written.
            </p>
          </div>
        </div>
      </section>

      <section className="section mobile-development-cta">
        <div className="container">
          <div className="mobile-development-cta-inner">
            <p className="section-subtitle">READY TO BUILD MOBILE?</p>
            <h2 className="section-title">Turn your next mobile idea into a product people rely on.</h2>
            <Link to="/contact" className="btn btn-secondary">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MobileDevelopment;
