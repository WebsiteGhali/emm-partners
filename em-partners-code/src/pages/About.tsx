import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { CheckCircle2, ScrollText, Package, Users, Brain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  {
    icon: ScrollText,
    title: "Rigueur méthodologique",
    description: "Chaque intervention suit une démarche documentée, de l'analyse du besoin à l'évaluation des résultats. Aucune étape n'est improvisée.",
  },
  {
    icon: Package,
    title: "Orientation livrables",
    description: "Nous ne livrons pas des rapports à ranger dans un tiroir. Chaque mission produit des ressources concrètes, directement mobilisables par vos équipes.",
  },
  {
    icon: Users,
    title: "Conseil et formation intégrés",
    description: "Nous articulons accompagnement stratégique et montée en compétences. La formation est toujours au service d'un objectif organisationnel plus large.",
  },
  {
    icon: Brain,
    title: "Usage responsable des outils numériques et de l'IA",
    description: "Nous intégrons l'IA dans nos pratiques et dans celles de nos clients — avec méthode, discernement et attention portée à la qualité et à la confidentialité.",
  },
];

const founders = [
  {
    name: "Kaoutar El Menzhi",
    role: "Associée fondatrice — Ingénierie de formation, innovation pédagogique et digital learning",
    initials: "KE",
    bio: [
      "Professeure de l'Enseignement Supérieur à l'Université Mohammed V de Rabat et Directrice du Centre d'Ingénierie et d'Innovation Pédagogique, Kaoutar El Menzhi apporte à EMM Partners une expertise de fond en ingénierie de formation, conception pédagogique, digital learning et intégration de l'IA en contexte éducatif et institutionnel.",
      "Responsable du premier MOOC certifiant marocain et maghrébin à l'international, coordinatrice de projets MOOC avec la Banque Islamique de Développement, l'UNICEF et l'Association Bidaya — SOS Maroc, et experte évaluatrice contractuelle auprès de l'ANEAQ. Plus de 25 ans d'enseignement supérieur et de direction de structures dédiées au e-learning et à l'innovation pédagogique.",
    ],
    domaines: [
      "Ingénierie de formation et développement des compétences",
      "Scénarisation pédagogique, storyboarding et ressources numériques",
      "Formation de formateurs et accompagnement des équipes pédagogiques",
      "Digital learning, MOOCs, SPOCs, plateformes LMS (Moodle, Open edX)",
      "Intégration de l'IA générative en pédagogie (NotebookLM, ChatGPT, Gemini)",
      "Évaluation des dispositifs et qualité pédagogique",
    ],
  },
  {
    name: "Mohamed El Mehdi El Menzhi",
    role: "Associé fondateur — Normes IFRS, consolidation et finance d'entreprise",
    initials: "ME",
    bio: [
      "Expert-comptable diplômé de l'État Français et Responsable de la division consolidation à Maroc Telecom, Mohamed El Mehdi El Menzhi apporte à EMM Partners une expertise technique pointue en normes IAS/IFRS, consolidation des comptes, diagnostic financier et évaluation des actifs.",
      "Auteur des ouvrages Comptes consolidés selon les normes IFRS — Manuel pratique (2025) et États financiers individuels selon les normes IFRS. Formateur IFRS auprès de Rabat Business School, Menara Université et Stellantis. Plus de 12 ans d'expérience opérationnelle en consolidation de groupes cotés.",
    ],
    domaines: [
      "Consolidation IFRS (périmètre, méthodes, éliminations intragroupe, restitution)",
      "Comptabilité en normes IAS/IFRS et conversion de référentiels",
      "Cartographie et gestion des risques financiers",
      "Diagnostic financier et évaluation des actifs (marques, base client)",
      "Formation des équipes financières et comptables",
    ],
  },
];

const About = () => {
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-premium">
          <div className="max-w-4xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
              À propos d'<span className="text-gradient-gold">EMM Partners</span>
            </h1>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Un cabinet de conseil en ingénierie de formation, digital learning et IA appliquée — au service d'organisations exigeantes.
            </p>
          </div>
        </div>
      </section>

      {/* ADN */}
      <section className="section-padding bg-background">
        <div className="container-premium max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">Notre ADN</h2>
          </div>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              EMM Partners est né d'un constat simple : les organisations ont des besoins de formation réels et croissants, mais disposent rarement des expertises méthodologiques pour les traduire en dispositifs efficaces. La formation est souvent conçue par urgence, copiée d'un modèle existant, ou déployée sans ingénierie préalable — avec des résultats décevants.
            </p>
            <p>
              C'est pour répondre à ce besoin que nous avons constitué EMM Partners : un cabinet alliant expertise pédagogique, ancrage académique, pratique professionnelle de terrain et maîtrise des outils numériques et de l'IA. Notre ambition n'est pas d'être le plus grand cabinet du marché — elle est d'être le partenaire le plus utile pour les organisations qui nous font confiance.
            </p>
          </div>
        </div>
      </section>

      {/* Approche - 4 piliers */}
      <section className="section-padding bg-muted/30">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
              Notre approche
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {pillars.map((p) => (
              <div key={p.title} className="group bg-card rounded-xl p-8 shadow-elegant hover:shadow-hover transition-all duration-300 border border-border/50 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <p.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experts engagés */}
      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
              Des experts engagés
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Les interventions d'EMM Partners sont portées par ses deux fondateurs. Leur complémentarité — pédagogie et ingénierie de formation d'un côté, finance et normes IFRS de l'autre — est au cœur de l'identité du cabinet.
            </p>
          </div>

          <div className="space-y-12">
            {founders.map((f) => (
              <div key={f.name} className="bg-card rounded-2xl p-8 lg:p-10 shadow-elegant border border-border/50">
                <div className="flex flex-col md:flex-row gap-6 md:items-start">
                  <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-gold flex items-center justify-center">
                    <span className="font-heading font-bold text-2xl text-primary">{f.initials}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-heading font-bold text-foreground mb-1">{f.name}</h3>
                    <p className="text-secondary font-medium italic mb-6">{f.role}</p>
                    <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
                      {f.bio.map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-semibold uppercase tracking-wider text-secondary mb-3">
                        Domaines d'intervention
                      </h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {f.domaines.map((d, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                            <CheckCircle2 className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-hero">
        <div className="container-premium text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary-foreground mb-6">
            Un projet de formation, une question sur notre offre ?
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-8">
            Nous répondons sous 48h à chaque demande, avec une proposition adaptée à votre contexte.
          </p>
          <Link to="/contact">
            <Button variant="hero" size="xl" className="group">
              Nous contacter
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default About;
