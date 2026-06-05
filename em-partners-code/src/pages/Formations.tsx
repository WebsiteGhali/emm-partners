import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Package, Target, ClipboardList, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

type Formation = {
  id: string;
  title: string;
  subtitle: string;
  format: string;
  objectifs: string[];
  livrable: string;
};

const formations: Formation[] = [
  {
    id: "consolidation-ifrs",
    title: "Consolidation IFRS",
    subtitle: "De la détermination du périmètre à la présentation des états consolidés.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Maîtriser les méthodes de consolidation (intégration globale, proportionnelle, MEE)",
      "Harmoniser les données et gérer les éliminations intragroupe",
      "Produire des états consolidés fiables et contrôlés",
    ],
    livrable: "Dossier de consolidation (trame, étapes, contrôles) + grilles d'éliminations + checklist qualité",
  },
  {
    id: "comptabilite-ifrs",
    title: "Comptabilité en normes IFRS",
    subtitle: "Conversion, écritures IFRS et reporting — mettre en place une information financière fiable.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Comprendre le cadre IFRS et ses impacts sur les états financiers",
      "Convertir les comptes (référentiel local → IFRS) avec une logique d'écritures",
      "Produire un reporting IFRS structuré, cohérent et traçable",
    ],
    livrable: "Kit de conversion IFRS + modèles d'écritures types + pack reporting",
  },
  {
    id: "risques",
    title: "Cartographie des risques (ERM)",
    subtitle: "De l'identification au plan d'action opérationnel.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Identifier et structurer les risques (processus, projets, SI, conformité)",
      "Évaluer et prioriser : impact, probabilité, criticité, niveaux de maîtrise",
      "Construire un plan d'action avec responsables, indicateurs et dispositif de suivi",
    ],
    livrable: "Registre des risques + cartographie visuelle (heatmap) + matrice de criticité + tableau de bord KRIs",
  },
  {
    id: "efficacite-pro",
    title: "Efficacité professionnelle augmentée",
    subtitle: "Productivité, qualité et traçabilité avec NotebookLM.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Structurer un corpus de documents (mails, notes, procédures, rapports)",
      "Accélérer la production de livrables (synthèses, briefs, CR, plans d'action)",
      "Sécuriser la qualité : traçabilité des sources, contrôle, confidentialité",
    ],
    livrable: "Mini promptbook \"travail quotidien\" + trames : CR, note de synthèse, brief décisionnel + charte d'usage",
  },
  {
    id: "ia",
    title: "IA au quotidien — De la demande au livrable",
    subtitle: "Méthode de requêtage augmentée, contrôle qualité et usage responsable.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Formuler des demandes claires et actionnables (brief → livrable)",
      "Améliorer la fiabilité : itération, vérification, réduction des erreurs",
      "Standardiser les pratiques d'équipe (templates, règles, réutilisation)",
    ],
    livrable: "Promptbook universel (templates par cas d'usage) + trames prêtes à l'emploi + charte d'usage responsable",
  },
  {
    id: "agents-ia",
    title: "Concevoir des agents IA métiers",
    subtitle: "Méthode sans code : workflows, prompts augmentés et contrôle qualité.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Modéliser un besoin en workflow d'agent (entrées → étapes → sorties)",
      "Rédiger des prompts augmentés (contexte, contraintes, format, critères qualité)",
      "Prototyper 1-2 agents réels et sécuriser les résultats",
    ],
    livrable: "Bibliothèque d'agents (prompts structurés, workflows) + templates de sorties + kit qualité et guide d'adoption",
  },
  {
    id: "ia-education",
    title: "IA et éducation — Enseignant augmenté avec NotebookLM",
    subtitle: "Concevoir cours, activités et évaluations plus vite sans perdre l'exigence académique.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Structurer un corpus pédagogique avec NotebookLM",
      "Produire plans de cours, fiches séance et activités",
      "Évaluer mieux : questions, barème, grille, contrôle qualité",
    ],
    livrable: "Mini promptbook pédagogique + trames : plan de cours, fiche séance, grille d'évaluation + charte d'usage responsable",
  },
  {
    id: "e-learning",
    title: "Ingénierie de formation e-learning",
    subtitle: "Concevoir, produire et déployer des formations en ligne prêtes à l'emploi.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Structurer un parcours (objectifs, séquencement, activités, évaluations)",
      "Produire des modules e-learning (scripts, storyboard, ressources, quiz)",
      "Déployer et mesurer : plateforme, suivi, qualité, indicateurs d'impact",
    ],
    livrable: "Blueprint du parcours + storyboards et scripts + kit de déploiement qualité (checklist, charte, tableau de bord)",
  },
  {
    id: "blockchain",
    title: "Blockchain et transformation des processus",
    subtitle: "Fondamentaux, cas d'usage, gouvernance et aide à la décision.",
    format: "1 journée | 2 jours | 2 jours + coaching | Présentiel ou distanciel",
    objectifs: [
      "Comprendre les fondamentaux (réseau, consensus, smart contracts)",
      "Identifier des cas d'usage à valeur (traçabilité, certification, automatisation)",
      "Cadrer un projet : gouvernance, risques, conformité, critères go/no-go",
    ],
    livrable: "Matrice \"Blockchain ou pas ?\" + fiches cas d'usage + canevas business case + kit de cadrage",
  },
];

const Formations = () => {
  const [selected, setSelected] = useState<Formation | null>(null);

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-premium">
          <div className="max-w-4xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
              Nos <span className="text-gradient-gold">Formations</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              9 formations courtes — 1 à 2 jours, livrables inclus, déployables immédiatement.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelected(f)}
                className="text-left group bg-card rounded-xl p-6 shadow-elegant hover:shadow-hover transition-all duration-500 border border-border/50 hover:-translate-y-1 flex flex-col"
              >
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 italic">{f.subtitle}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Clock className="w-4 h-4 text-secondary" />
                  <span>1 j. | 2 j. | 2 j. + coaching</span>
                </div>
                <div className="mt-auto flex items-center gap-2 text-secondary text-sm font-medium">
                  Voir le programme
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-premium text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-6">
            Prêt à former vos équipes ?
          </h2>
          <p className="text-muted-foreground mb-8">
            Contactez-nous pour échanger sur vos besoins. Nous répondons sous 48h avec une proposition adaptée.
          </p>
          <Link to="/contact">
            <Button variant="gold" size="xl" className="group">
              Demander un devis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-heading">{selected.title}</DialogTitle>
                <DialogDescription className="italic">{selected.subtitle}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-secondary mb-1">Format</p>
                  <p className="text-sm text-foreground">{selected.format}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-5 h-5 text-secondary" />
                    <h4 className="font-heading font-semibold">Objectifs clés</h4>
                  </div>
                  <ul className="space-y-2 ml-7 list-disc text-sm text-muted-foreground">
                    {selected.objectifs.map((o, i) => <li key={i}>{o}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Package className="w-5 h-5 text-secondary" />
                    <h4 className="font-heading font-semibold">Livrable clé</h4>
                  </div>
                  <p className="text-sm text-muted-foreground ml-7">{selected.livrable}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                  <Link to="/contact" className="flex-1" onClick={() => setSelected(null)}>
                    <Button variant="gold" className="w-full">Demander un devis</Button>
                  </Link>
                  <Link to="/contact" className="flex-1" onClick={() => setSelected(null)}>
                    <Button variant="outline-gold" className="w-full">Prendre contact</Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default Formations;
