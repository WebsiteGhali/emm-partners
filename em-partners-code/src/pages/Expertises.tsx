import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { ArrowRight, Target, BarChart3, Lightbulb, Brain, BookOpen, Shield, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const expertises = [
  {
    id: "strategie",
    icon: Target,
    title: "Stratégie & Gouvernance",
    subtitle: "Piloter la performance durablement",
    description: "Nous accompagnons les dirigeants dans la définition et la mise en œuvre de stratégies ambitieuses, en optimisant les structures de gouvernance pour une prise de décision efficace.",
    problematique: "Comment aligner vision stratégique, organisation et opérations pour créer une valeur durable tout en s'adaptant aux évolutions du marché ?",
    approche: "Notre approche combine diagnostic stratégique approfondi, benchmark sectoriel et co-construction avec vos équipes pour élaborer des stratégies pragmatiques et différenciantes.",
    livrables: [
      "Plan stratégique à 3-5 ans",
      "Cartographie des processus de gouvernance",
      "Tableaux de bord stratégiques",
      "Feuille de route opérationnelle",
    ],
    benefices: [
      "Vision clarifiée et partagée par tous",
      "Gouvernance optimisée et agile",
      "Meilleure allocation des ressources",
      "Avantage compétitif renforcé",
    ],
  },
  {
    id: "finance",
    icon: BarChart3,
    title: "Finance & Reporting",
    subtitle: "Maîtriser l'information financière",
    description: "Expertise complète en normes IFRS, consolidation des comptes et pilotage de la performance financière pour une information fiable et stratégique.",
    problematique: "Comment produire une information financière fiable, conforme aux normes internationales et utile à la prise de décision stratégique ?",
    approche: "Nous déployons une méthodologie rigoureuse couvrant l'ensemble du cycle financier, de la production comptable au reporting de gestion, avec un focus sur l'automatisation et la qualité des données.",
    livrables: [
      "Comptes consolidés IFRS",
      "Reporting financier automatisé",
      "Tableaux de bord de performance",
      "Documentation des processus",
    ],
    benefices: [
      "Conformité réglementaire assurée",
      "Délais de clôture réduits",
      "Qualité de l'information améliorée",
      "Pilotage financier optimisé",
    ],
  },
  {
    id: "innovation",
    icon: Lightbulb,
    title: "Innovation Pédagogique",
    subtitle: "Transformer l'apprentissage",
    description: "Conception et déploiement de dispositifs de formation innovants, intégrant les dernières avancées en ingénierie pédagogique et technologies éducatives.",
    problematique: "Comment développer les compétences de vos collaborateurs de manière engageante, efficace et alignée avec vos objectifs stratégiques ?",
    approche: "Nous concevons des parcours d'apprentissage blended, combinant présentiel, digital et expérientiel, avec une attention particulière à l'engagement et à la mesure des acquis.",
    livrables: [
      "Ingénierie de formation sur-mesure",
      "Contenus pédagogiques multimodaux",
      "Plateformes LMS personnalisées",
      "Dispositifs d'évaluation",
    ],
    benefices: [
      "Engagement des apprenants renforcé",
      "Transfert de compétences accéléré",
      "ROI formation mesurable",
      "Culture d'apprentissage développée",
    ],
  },
  {
    id: "ia",
    icon: Brain,
    title: "IA Appliquée",
    subtitle: "Libérer le potentiel de l'intelligence artificielle",
    description: "Intégration stratégique de l'IA dans vos processus métiers pour automatiser, optimiser et innover, avec une approche éthique et responsable.",
    problematique: "Comment tirer parti de l'IA pour transformer vos opérations tout en maîtrisant les risques et en préservant la valeur humaine ?",
    approche: "Nous identifions les cas d'usage à fort impact, développons des POC pragmatiques et accompagnons le déploiement avec une attention particulière à l'adoption par les équipes.",
    livrables: [
      "Cartographie des opportunités IA",
      "Proof of Concept validés",
      "Roadmap de déploiement",
      "Formation des équipes",
    ],
    benefices: [
      "Productivité augmentée",
      "Nouveaux services innovants",
      "Avantage compétitif technologique",
      "Montée en compétences des équipes",
    ],
  },
  {
    id: "narration",
    icon: BookOpen,
    title: "Narration Stratégique",
    subtitle: "Créer des récits qui transforment",
    description: "Construction de récits stratégiques impactants pour vos communications internes et externes, présentations investisseurs et transformation culturelle.",
    problematique: "Comment construire un récit cohérent et engageant qui porte votre vision et mobilise vos parties prenantes autour de vos projets ?",
    approche: "Nous combinons expertise en storytelling, connaissance des enjeux business et maîtrise des codes de communication pour créer des narratifs authentiques et percutants.",
    livrables: [
      "Plateforme de marque stratégique",
      "Présentations investisseurs",
      "Récits de transformation",
      "Kits de communication interne",
    ],
    benefices: [
      "Message clarifié et différenciant",
      "Parties prenantes mobilisées",
      "Image de marque renforcée",
      "Transformation culturelle accélérée",
    ],
  },
  {
    id: "conformite",
    icon: Shield,
    title: "Conformité & Finances Publiques",
    subtitle: "Sécuriser et optimiser",
    description: "Accompagnement des organisations publiques et privées dans leur mise en conformité réglementaire et l'optimisation de leur gestion financière.",
    problematique: "Comment assurer la conformité réglementaire tout en optimisant l'efficience de votre gestion financière dans un environnement de plus en plus contrôlé ?",
    approche: "Nous déployons une veille réglementaire active, des audits de conformité réguliers et des plans d'action pragmatiques pour sécuriser vos opérations.",
    livrables: [
      "Audits de conformité",
      "Plans de mise en conformité",
      "Procédures et contrôles internes",
      "Formation des équipes",
    ],
    benefices: [
      "Risques réglementaires maîtrisés",
      "Processus sécurisés",
      "Coûts de non-conformité évités",
      "Sérénité des dirigeants",
    ],
  },
];

const Expertises = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-premium">
          <div className="max-w-4xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
              Nos <span className="text-gradient-gold">Expertises</span>
            </h1>
            <p className="text-xl text-primary-foreground/70 leading-relaxed">
              Une approche intégrée combinant excellence technique et vision stratégique 
              pour répondre aux défis complexes de votre organisation.
            </p>
          </div>
        </div>
      </section>

      {/* Expertises List */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="space-y-24">
            {expertises.map((expertise, index) => (
              <div
                key={expertise.id}
                id={expertise.id}
                className="scroll-mt-32"
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center">
                        <expertise.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
                          {expertise.title}
                        </h2>
                        <p className="text-secondary font-medium">{expertise.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {expertise.description}
                    </p>

                    {/* Problématique */}
                    <div className="bg-muted/50 rounded-xl p-6 mb-6">
                      <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-secondary mb-3">
                        Problématique
                      </h3>
                      <p className="text-foreground italic">
                        {expertise.problematique}
                      </p>
                    </div>

                    {/* Approche */}
                    <div className="mb-8">
                      <h3 className="text-sm font-heading font-semibold uppercase tracking-wider text-secondary mb-3">
                        Notre Approche
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {expertise.approche}
                      </p>
                    </div>
                  </div>

                  {/* Cards */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    {/* Livrables */}
                    <div className="bg-card rounded-xl p-6 shadow-elegant border border-border/50">
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                        Livrables
                      </h3>
                      <ul className="space-y-3">
                        {expertise.livrables.map((livrable, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{livrable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bénéfices */}
                    <div className="bg-gradient-hero rounded-xl p-6">
                      <h3 className="text-lg font-heading font-semibold text-primary-foreground mb-4">
                        Bénéfices
                      </h3>
                      <ul className="space-y-3">
                        {expertise.benefices.map((benefice, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                              <CheckCircle2 className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-primary-foreground/90">{benefice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Separator */}
                {index < expertises.length - 1 && (
                  <div className="mt-24 flex justify-center">
                    <div className="w-24 h-px bg-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted/30">
        <div className="container-premium text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mb-6">
              Un projet en tête ?
            </h2>
            <p className="text-muted-foreground mb-8">
              Discutons de vos enjeux et de la manière dont nous pouvons vous accompagner.
            </p>
            <Link to="/contact">
              <Button variant="gold" size="xl" className="group">
                Prendre contact
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Expertises;
