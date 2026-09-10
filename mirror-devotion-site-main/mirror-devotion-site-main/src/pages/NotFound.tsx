import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Compass } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-section-alt via-background to-background px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Compass className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-6xl font-bold text-gradient font-devanagari mb-2">404</h1>
        <div className="section-divider mx-auto mb-6" />
        <h2 className="text-xl font-semibold text-foreground mb-2">पृष्ठ सापडले नाही</h2>
        <p className="text-muted-foreground text-sm mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 glow-shadow text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          मुख्यपृष्ठावर जा
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
