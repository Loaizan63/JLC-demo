import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail } from 'lucide-react';

const CTA = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary via-primary/95 to-primary/90 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Lleva tu contabilidad al siguiente nivel
          </h2>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Agenda una asesoría gratuita y descubre cómo podemos ayudarte a optimizar las finanzas de tu empresa con soluciones contables profesionales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg shadow-accent group"
            >
              Contáctanos ahora
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 backdrop-blur-sm font-semibold text-lg"
              asChild
            >
              <a href="tel:+573013603652">
                <Phone className="mr-2 w-5 h-5" />
                Llámanos
              </a>
            </Button>
          </div>

          {/* Quick Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center text-primary-foreground/80">
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              <span className="font-medium">+57 301 360 3652</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              <span className="font-medium">contacto@jlcgrupoconsultor.com.co</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
