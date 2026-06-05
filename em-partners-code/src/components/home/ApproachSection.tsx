import { CheckCircle2 } from "lucide-react";

const approaches = [
  { number: "01", title: "Comprendre votre besoin", description: "Cadrage rigoureux, écoute, documentation du contexte et des objectifs réels." },
  { number: "02", title: "Diagnostiquer l'existant", description: "Analyse des dispositifs en place, compétences disponibles, environnement technique." },
  { number: "03", title: "Concevoir la solution", description: "Architecture pédagogique, objectifs, parcours, formats, séquences, activités, évaluations." },
  { number: "04", title: "Produire les contenus et livrables", description: "Supports, storyboards, modules e-learning, guides, promptbooks, ressources numériques." },
  { number: "05", title: "Accompagner le déploiement", description: "Formation des équipes, accompagnement des formateurs, ajustements en temps réel." },
  { number: "06", title: "Évaluer, ajuster et pérenniser", description: "Indicateurs de suivi, tableaux de bord, analyse des résultats, amélioration continue." },
];

const values = [
  "Rigueur méthodologique à chaque étape",
  "Livrables concrets et directement mobilisables",
  "Conseil et formation systématiquement intégrés",
  "Usage responsable des outils numériques et de l'IA",
];

export function ApproachSection() {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <div className="gold-line mb-6" />
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
              Notre approche
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Une méthodologie en 6 étapes, éprouvée sur des projets de formation complexes.
            </p>

            <div className="space-y-4">
              {values.map((value) => (
                <div key={value} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {approaches.map((approach, index) => (
              <div
                key={approach.number}
                className="group relative bg-card rounded-xl p-6 shadow-elegant hover:shadow-hover transition-all duration-300 border border-border/50"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <span className="text-4xl font-heading font-bold text-secondary/30 group-hover:text-secondary transition-colors duration-300">
                      {approach.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                      {approach.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {approach.description}
                    </p>
                  </div>
                </div>
                {index < approaches.length - 1 && (
                  <div className="absolute left-9 top-full w-px h-6 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
