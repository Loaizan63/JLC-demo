import { Card, CardContent } from '@/components/ui/card';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'María González',
      position: 'Directora General',
      company: 'Grupo Comercial MG',
      text: 'JLC Grupo Consultor transformó nuestra contabilidad. Su asesoría profesional nos ayudó a optimizar recursos y tomar mejores decisiones financieras.',
      rating: 5,
    },
    {
      name: 'Carlos Ramírez',
      position: 'CEO',
      company: 'Tecnología Avanzada SA',
      text: 'El equipo de JLC es excepcional. Su atención personalizada y conocimiento profundo nos ha dado la tranquilidad que necesitábamos en temas contables.',
      rating: 5,
    },
    {
      name: 'Ana Martínez',
      position: 'Fundadora',
      company: 'Emprendimientos del Valle',
      text: 'Como emprendedora, encontré en JLC el apoyo que necesitaba. Me ayudaron desde cero a estructurar mis finanzas de manera profesional.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonios" className="py-20 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-muted-foreground">
            La confianza de nuestros clientes es nuestro mayor logro. Conoce sus experiencias trabajando con nosotros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="hover-lift border-border bg-card shadow-sm"
            >
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Quote className="w-10 h-10 text-accent/40" />
                </div>
                
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.position}
                  </div>
                  <div className="text-sm text-accent font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
