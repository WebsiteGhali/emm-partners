import { Layout } from "@/components/layout/Layout";

const Confidentialite = () => (
  <Layout>
    <section className="pt-32 pb-16 bg-gradient-hero">
      <div className="container-premium max-w-4xl">
        <div className="gold-line mb-6" />
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-primary-foreground mb-6">
          Politique de <span className="text-gradient-gold">confidentialité</span>
        </h1>
        <p className="text-primary-foreground/70">Dernière mise à jour : janvier 2025</p>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container-premium max-w-4xl prose prose-slate">
        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-3">1. Introduction</h2>
            <p>La présente Politique de Confidentialité décrit la manière dont EMM Partners collecte, utilise, stocke et protège les données personnelles des visiteurs, clients, partenaires et utilisateurs de ses services, conformément au RGPD et aux lois applicables.</p>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-3">2. Données collectées</h2>
            <p>Nous collectons uniquement les données nécessaires au traitement de votre demande : nom, prénom, email professionnel, organisation, fonction, type de demande et contenu du message.</p>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-3">3. Utilisation des données</h2>
            <p>Vos données sont utilisées exclusivement pour répondre à votre demande, vous proposer une offre adaptée et assurer le suivi de la relation. Elles ne sont jamais cédées à des tiers.</p>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-3">4. Vos droits</h2>
            <p>Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression, de portabilité et d'opposition. Pour exercer ces droits : contact@emm-partners.com</p>
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-foreground mb-3">5. Contact</h2>
            <p>Pour toute question relative à cette politique : <a href="mailto:contact@emm-partners.com" className="text-secondary hover:underline">contact@emm-partners.com</a></p>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Confidentialite;
