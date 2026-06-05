import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/about" },
  { name: "Expertises", href: "/expertises" },
  { name: "Formations", href: "/formations" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-elegant py-3"
          : "bg-transparent py-6"
      )}
    >
      <div className="container-premium">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-lg bg-gradient-gold flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform duration-300">
              <span className="font-heading font-bold text-lg text-primary">EMM</span>
            </div>
            <div className="hidden sm:block">
              <span className={cn(
                "font-heading font-semibold text-lg tracking-wide transition-colors duration-300",
                isScrolled ? "text-foreground" : "text-primary-foreground"
              )}>
                EMM Partners
              </span>
              <div className="gold-line mt-1 group-hover:w-full transition-all duration-300" />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "relative font-medium text-sm tracking-wide transition-colors duration-300 group",
                  location.pathname === item.href
                    ? "text-secondary"
                    : isScrolled ? "text-foreground hover:text-secondary" : "text-primary-foreground/90 hover:text-primary-foreground"
                )}
              >
                {item.name}
                <span className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300",
                  location.pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                )} />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link to="/contact">
              <Button variant={isScrolled ? "gold" : "hero-outline"} size="sm">
                Présentez-nous votre projet
              </Button>
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors duration-300",
              isScrolled ? "text-foreground hover:bg-muted" : "text-primary-foreground hover:bg-primary-foreground/10"
            )}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isMobileMenuOpen ? "max-h-96 mt-4" : "max-h-0"
          )}
        >
          <div className="bg-background rounded-xl shadow-elegant p-6 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "block py-2 font-medium transition-colors duration-300",
                  location.pathname === item.href
                    ? "text-secondary"
                    : "text-foreground hover:text-secondary"
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <Link to="/contact">
                <Button variant="gold" className="w-full">
                  Présentez-nous votre projet
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
