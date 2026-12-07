import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollManager from './components/ScrollManager';
import ScrollReveal from './components/ScrollReveal';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import NetSuite from './pages/NetSuite';
import SuiteCommerce from './pages/SuiteCommerce';
import MobileDevelopment from './pages/MobileDevelopment';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import FirstBlogPost from './pages/blog/FirstBlogPost';
import SecondBlogPost from './pages/blog/SecondBlogPost';
import NotFound from './pages/NotFound';

// Menu sub-pages open their parent page and scroll to the section with the same id
// (see ScrollManager), e.g. /netsuite/integration -> id="integration" on the NetSuite page.
const sectionRoutes = [
  { base: '/netsuite', sections: ['implementation', 'customization', 'integration'], element: <NetSuite /> },
  { base: '/suitecommerce', sections: ['customization', 'development'], element: <SuiteCommerce /> },
  { base: '/mobile-development', sections: ['react-native', 'flutter', 'mobile-experiences'], element: <MobileDevelopment /> },
];

function App() {
  return (
    <Router>
      <ScrollManager />
      <ScrollReveal />
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/netsuite" element={<NetSuite />} />
            <Route path="/suitecommerce" element={<SuiteCommerce />} />
            <Route path="/mobile-development" element={<MobileDevelopment />} />
            {sectionRoutes.flatMap(({ base, sections, element }) =>
              sections.map((section) => (
                <Route key={`${base}/${section}`} path={`${base}/${section}`} element={element} />
              ))
            )}
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/first-blog-post" element={<FirstBlogPost />} />
            <Route path="/blog/second-blog-post" element={<SecondBlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
