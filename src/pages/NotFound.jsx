import { Link } from 'react-router-dom';
import './NotFound.scss';

const NotFound = () => {
  return (
    <section className="not-found">
      <div className="container not-found-inner">
        <p className="section-subtitle">404</p>
        <h1 className="section-title">We couldn’t find that page.</h1>
        <p className="not-found-text">
          The link may be out of date, or the page may have moved. Try one of these instead.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/services" className="btn btn-secondary">Our Services</Link>
          <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
