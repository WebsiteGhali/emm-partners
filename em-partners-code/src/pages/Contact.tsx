import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Mail, Phone, MapPin, Send, MessageCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    organisation: "",
    fonction: "",
    email: "",
    typeDemande: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    toast({
      title: "Message envoyé",
      description: "Nous vous répondrons sous 48h ouvrées.",
    });
    setFormData({ firstName: "", lastName: "", organisation: "", fonction: "", email: "", typeDemande: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container-premium">
          <div className="max-w-4xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
              <span className="text-gradient-gold">Contactez</span>-nous
            </h1>
            <div className="space-y-4 text-lg text-primary-foreground/80 leading-relaxed">
              <p>
                Vous souhaitez nous présenter un projet, adapter une formation à votre contexte ou envisager un accompagnement sur mesure ? Décrivez-nous votre besoin — nous prenons le temps de lire chaque demande et de vous répondre de manière personnalisée.
              </p>
              <p>
                Nous répondons à chaque demande sous 48h ouvrées. Pour un échange immédiat, contactez-nous directement sur WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-premium">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-heading font-bold text-foreground mb-8">Nos coordonnées</h2>
              <div className="space-y-6">
                <a href="mailto:contact@emm-partners.com" className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:shadow-elegant transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">contact@emm-partners.com</p>
                  </div>
                </a>

                <a href="tel:+212611195515" className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50 hover:shadow-elegant transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Téléphone</p>
                    <p className="text-muted-foreground">+212 6 11 19 55 15</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Adresse</p>
                    <p className="text-muted-foreground">Rabat, Maroc</p>
                  </div>
                </div>

                <a
                  href="https://wa.me/212611195515"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full p-4 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#20BD5A] transition-colors duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  Nous contacter sur WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-card rounded-2xl p-8 shadow-elegant border border-border/50">
                <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Présentez-nous votre projet</h2>
                <p className="text-muted-foreground mb-8">Remplissez le formulaire ci-dessous — réponse personnalisée sous 48h ouvrées.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">Prénom *</label>
                      <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required className="h-12" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">Nom *</label>
                      <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required className="h-12" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="organisation" className="block text-sm font-medium text-foreground mb-2">Organisation</label>
                      <Input id="organisation" name="organisation" value={formData.organisation} onChange={handleChange} className="h-12" />
                    </div>
                    <div>
                      <label htmlFor="fonction" className="block text-sm font-medium text-foreground mb-2">Fonction</label>
                      <Input id="fonction" name="fonction" value={formData.fonction} onChange={handleChange} className="h-12" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email professionnel *</label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="h-12" />
                  </div>

                  <div>
                    <label htmlFor="typeDemande" className="block text-sm font-medium text-foreground mb-2">Type de demande *</label>
                    <Select value={formData.typeDemande} onValueChange={(v) => setFormData((p) => ({ ...p, typeDemande: v }))} required>
                      <SelectTrigger id="typeDemande" className="h-12">
                        <SelectValue placeholder="Choisissez une option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="formation-thematique">Formation thématique (IFRS, risques, IA, blockchain…)</SelectItem>
                        <SelectItem value="ingenierie">Ingénierie de formation sur mesure</SelectItem>
                        <SelectItem value="accompagnement">Accompagnement pédagogique ou digitalisation</SelectItem>
                        <SelectItem value="conseil">Conseil stratégique et transformation</SelectItem>
                        <SelectItem value="autre">Autre / Je ne sais pas encore</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message *</label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Décrivez votre projet ou votre demande..." rows={6} className="resize-none" />
                  </div>

                  <Button type="submit" variant="gold" size="xl" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer le message
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </Button>

                  <p className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Lock className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                    Vos informations restent strictement confidentielles. Chaque demande fait l'objet d'une réponse personnalisée.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
