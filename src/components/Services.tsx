import { Calculator, FileText, TrendingUp, Users, ClipboardCheck, Briefcase } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: Calculator,
      title: 'Contaduría empresarial',
      description: 'Llevamos la contabilidad completa de tu empresa con precisión y cumplimiento normativo.',
    },
    {
      icon: FileText,
      title: 'Asesoría tributaria',
      description: 'Optimizamos tu carga fiscal y te mantenemos al día con las obligaciones tributarias.',
    },
    {
      icon: TrendingUp,
      title: 'Planeación financiera',
      description: 'Diseñamos estrategias financieras para maximizar la rentabilidad de tu negocio.',
    },
    {
      icon: Users,
      title: 'Nómina y cumplimiento normativo',
      description: 'Administramos tu nómina y aseguramos el cumplimiento de todas las regulaciones laborales.',
    },
    {
      icon: ClipboardCheck,
      title: 'Auditorías internas',
      description: 'Realizamos auditorías exhaustivas para identificar áreas de mejora y prevenir riesgos.',
    },
    {
      icon: Briefcase,
      title: 'Consultoría empresarial',
      description: 'Asesoría integral para la toma de decisiones estratégicas y crecimiento sostenible.',
    },
  ];

  return (
    <section id="servicios" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
            Nuestros servicios
          </h2>
          <p className="text-lg text-muted-foreground">
            Ofrecemos un portafolio completo de servicios contables y financieros diseñados para impulsar el éxito de tu empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="hover-lift border-border transition-all duration-300 hover:border-accent/50 group"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <CardTitle className="text-xl text-primary">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
