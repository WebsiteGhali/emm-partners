import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4B078' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container-premium relative z-10 pt-24 pb-16">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8 animate-fade-up opacity-0">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-primary-foreground/90">Conseil en ingénierie de formation & digital learning</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight mb-6 animate-fade-up opacity-0 stagger-1">
            Maîtriser les transformations.
            <br />
            <span className="text-gradient-gold">Concevoir des formations qui produisent des résultats.</span>
          </h1>

          <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-3xl mb-6 leading-relaxed animate-fade-up opacity-0 stagger-2">
            Accompagner les organisations de l'analyse au déploiement.
          </p>

          <p className="text-base sm:text-lg text-primary-foreground/70 max-w-3xl mb-10 leading-relaxed animate-fade-up opacity-0 stagger-2">
            EMM Partners accompagne les entreprises, universités, institutions publiques, associations et ONG dans la conception, la digitalisation et la transformation de leurs dispositifs de formation. Du diagnostic initial à la mise en œuvre opérationnelle, avec méthode et livrables concrets à chaque étape.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up opacity-0 stagger-3">
            <Link to="/contact">
              <Button variant="hero" size="xl" className="group">
                Présentez-nous votre projet
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
            <Link to="/formations">
              <Button variant="hero-outline" size="xl">
                Voir nos formations
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-secondary" />
        </div>
      </div>
    </section>
  );
}
