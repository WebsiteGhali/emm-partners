import { Award, Layers, Settings, Package } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Expertise métier éprouvée",
    description: "Des intervenants issus du terrain : enseignement supérieur, grande entreprise, audit, direction pédagogique. Pas des formateurs généralistes.",
  },
  {
    icon: Layers,
    title: "Approche conseil & formation intégrée",
    description: "Nous ne séparons pas le conseil de la formation. Chaque mission produit à la fois une réflexion stratégique et des outils directement mobilisables.",
  },
  {
    icon: Settings,
    title: "Méthodes rigoureuses et sur mesure",
    description: "Aucune solution standardisée. Chaque dispositif est conçu à partir de votre contexte, vos publics et vos objectifs.",
  },
  {
    icon: Package,
    title: "Livrables opérationnels, prêts à l'emploi",
    description: "Promptbooks, storyboards, référentiels, guides, modules e-learning, tableaux de bord. Vous repartez avec des ressources utilisables immédiatement.",
  },
];

export function ExpertisesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-premium">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Une expertise construite sur l'expérience et la rigueur
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            EMM Partners réunit deux expertises complémentaires : l'ingénierie de formation, la pédagogie et le digital learning d'un côté ; la finance, la consolidation et les normes IFRS de l'autre. Cette combinaison nous permet d'accompagner des organisations exigeantes sur des sujets à la fois techniques et pédagogiques — avec des livrables utilisables dès la fin de chaque intervention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative bg-card rounded-xl p-8 shadow-elegant hover:shadow-hover transition-all duration-500 hover:-translate-y-1 border border-border/50"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <pillar.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
