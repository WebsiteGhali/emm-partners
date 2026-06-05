import { Layout } from "@/components/layout/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Qui est EMM Partners ?", a: "EMM Partners est un cabinet de conseil en ingénierie de formation, digital learning et IA appliquée, basé à Rabat, Maroc, intervenant pour entreprises, universités, institutions et ONG." },
  { q: "Quels publics accompagnez-vous ?", a: "Entreprises privées, universités et écoles, institutions publiques, associations et ONG — au Maroc et en Afrique francophone." },
  { q: "Sous quels formats interviennent vos formations ?", a: "1 journée, 2 jours, ou 2 jours + coaching. Présentiel ou distanciel selon vos contraintes." },
  { q: "Proposez-vous des formations sur mesure ?", a: "Oui, chaque dispositif peut être adapté à votre contexte, vos publics et vos objectifs. Contactez-nous pour un devis personnalisé." },
  { q: "Sous quel délai répondez-vous à une demande ?", a: "Nous répondons à chaque demande sous 48h ouvrées avec une première analyse." },
  { q: "Mes informations sont-elles confidentielles ?", a: "Oui. Vos informations restent strictement confidentielles et ne sont jamais cédées à des tiers." },
];

const FAQ = () => (
  <Layout>
    <section className="pt-32 pb-16 bg-gradient-hero">
      <div className="container-premium max-w-4xl">
        <div className="gold-line mb-6" />
        <h1 className="text-4xl sm:text-5xl font-heading font-bold text-primary-foreground mb-6">
          Questions <span className="text-gradient-gold">fréquentes</span>
        </h1>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container-premium max-w-3xl">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-card border border-border/50 rounded-xl px-6">
              <AccordionTrigger className="text-left font-heading font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  </Layout>
);

export default FAQ;
