import { Link, useLocation } from "react-router-dom";
import { BarChart3, ShoppingBag } from "lucide-react";

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-xl tracking-tight">
          Maison
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <ShoppingBag className="h-4 w-4" />
              Shop
            </span>
          </Link>
          <Link
            to="/dashboard"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/dashboard" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <span className="flex items-center gap-1.5">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
