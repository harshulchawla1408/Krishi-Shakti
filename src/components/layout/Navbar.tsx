import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Farmer Guide", to: "/farmer-guide" },
  { label: "Schemes", to: "/government-schemes" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, signOut, isAdmin, isEmployee } = useAuth();
  const { cartCount } = useCart();

  return (
    <>
      <div className="india-flag-bar w-full" />
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full tricolor-gradient flex items-center justify-center">
              <span className="text-white font-bold text-sm">NFL</span>
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-lg text-foreground">Krishi Shakti</span>
              <span className="block text-[10px] text-muted-foreground -mt-1">NFL Bathinda</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted ${location.pathname === link.to ? "text-primary bg-primary/5" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            ))}
            {isEmployee && !isAdmin && (
              <Link to="/my-employee-profile"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted ${location.pathname.startsWith("/my-employee-profile") || location.pathname.startsWith("/employee") ? "text-primary bg-primary/5" : "text-muted-foreground"}`}>
                My Profile
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-muted ${location.pathname.startsWith("/admin") ? "text-primary bg-primary/5" : "text-muted-foreground"}`}>
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
                )}
              </Button>
            </Link>
            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/dashboard"><Button variant="ghost" size="sm"><User className="h-4 w-4 mr-1" /><span className="hidden sm:inline">Dashboard</span></Button></Link>
                <Button variant="ghost" size="icon" onClick={signOut} title="Sign Out"><LogOut className="h-4 w-4" /></Button>
              </div>
            ) : (
              <Link to="/auth"><Button size="sm" className="bg-primary hover:bg-primary/90"><User className="h-4 w-4 mr-1" /><span className="hidden sm:inline">Login</span></Button></Link>
            )}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden border-t bg-card pb-4">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)}
                className={`block px-6 py-3 text-sm font-medium transition-colors hover:bg-muted ${location.pathname === link.to ? "text-primary bg-primary/5" : "text-muted-foreground"}`}>
                {link.label}
              </Link>
            ))}
            {isEmployee && !isAdmin && (
              <Link to="/my-employee-profile" onClick={() => setOpen(false)}
                className="block px-6 py-3 text-sm font-medium transition-colors hover:bg-muted text-muted-foreground">
                My Employee Profile
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)}
                className="block px-6 py-3 text-sm font-medium transition-colors hover:bg-muted text-muted-foreground">
                Admin Panel
              </Link>
            )}
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
