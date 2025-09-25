import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <div className="gradient-primary p-4 rounded-2xl w-20 h-20 mx-auto flex items-center justify-center">
            <Droplets className="h-10 w-10 text-primary-foreground" />
          </div>
          <div className="space-y-2">
            <h1 className="text-6xl font-bold gradient-primary bg-clip-text text-transparent">404</h1>
            <h2 className="text-2xl font-semibold">Page Not Found</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              The water quality page you're looking for doesn't exist or has been moved.
            </p>
          </div>
        </div>
        
        <div className="space-y-4">
          <Link to="/">
            <Button className="gradient-primary">
              <Home className="h-4 w-4 mr-2" />
              Return to Dashboard
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground">
            Need help? Check our <Link to="/learning" className="text-primary hover:underline">Learning Center</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
