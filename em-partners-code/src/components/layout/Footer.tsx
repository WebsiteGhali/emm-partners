import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const navigation = {
  expertises: [
    { name: "Consolidation IFRS", href: "/expertises#consolidation-ifrs" },
    { name: "Comptabilité IFRS", href: "/expertises#comptabilite-ifrs" },
    { name: "Cartographie des risques", href: "/expertises#risques" },
    { name: "IA au quotidien", href: "/expertises#ia" },
    { name: "Ingénierie e-learning", href: "/expertises#e-learning" },
  ],
  company: [
    { name: "À propos", href: "/about" },
    { name: "Formations", href: "/formations" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container-premium py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center">
                <span className="font-heading font-bold text-lg text-primary">EMM</span>
              </div>
              <span className="font-heading font-semibold text-lg">EMM Partners</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Société de conseil en ingénierie de formation, digital learning et IA appliquée. Accompagnement sur mesure pour entreprises, universités, institutions et organisations.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-secondary hover:border-secondary hover:text-primary transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-6 text-secondary">
              Expertises
            </h3>
            <ul className="space-y-3">
              {navigation.expertises.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-6 text-secondary">
              Cabinet
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors duration-300">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider mb-6 text-secondary">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:contact@emm-partners.com" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-secondary transition-colors duration-300">
                  <Mail className="w-4 h-4 text-secondary" />
                  contact@emm-partners.com
                </a>
              </li>
              <li>
                <a href="tel:+212611195515" className="flex items-center gap-3 text-sm text-primary-foreground/70 hover:text-secondary transition-colors duration-300">
                  <Phone className="w-4 h-4 text-secondary" />
                  +212 6 11 19 55 15
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-primary-foreground/70">
                  <MapPin className="w-4 h-4 text-secondary mt-0.5" />
                  <span>Rabat, Maroc</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-premium py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            © {new Date().getFullYear()} EMM Partners. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/confidentialite" className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors duration-300">
              Politique de confidentialité
            </Link>
            <Link to="/faq" className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors duration-300">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
