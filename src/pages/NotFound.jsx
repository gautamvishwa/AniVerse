import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

function NotFound() {
  return (
    <section className="not-found">
      <AlertCircle size={55} />

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;