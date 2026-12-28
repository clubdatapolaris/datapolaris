import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import PageTransition from "../components/PageTransition";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <PageTransition>
      <main className="min-h-[80vh] flex items-center justify-center bg-club-dark text-white px-4 pt-24">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-orange-500 mb-4 font-display">404</h1>
          <p className="text-xl text-white/75 mb-6">Oops! Page not found</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-2.5 rounded-full bg-club-accent text-club-dark font-semibold hover:bg-club-accent-light transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </main>
    </PageTransition>
  );
};

export default NotFound;
