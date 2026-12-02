
import { Link } from "react-router-dom";

export default function ForbiddenPage() {

  return (
    <section className="not-found">

      <h1 className="error-code">403</h1>

      <h2>Access Denied</h2>

      <p>
        You do not have permission to access
        this resource.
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
