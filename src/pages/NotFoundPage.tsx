
import { Link } from "react-router-dom";

export default function NotFoundPage() {

  return (
    <section className="not-found">

      <h1 className="error-code">404</h1>

      <h2>Page Not Found</h2>

      <p>
        The requested page does not exist.
      </p>

      <Link
        to="/"
        className="route-button"
      >
        Return to Dashboard
      </Link>

    </section>
  );
}
