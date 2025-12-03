// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center text-center py-5">
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <p className="h4 fw-semibold mt-3">Page Not Found</p>
      <p className="text-muted mb-4">Sorry, the page you are looking for does not exist.</p>
      <Link to="/">
        <button className="btn btn-primary btn-lg rounded-pill px-5 py-2">
          Go to Homepage
        </button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
