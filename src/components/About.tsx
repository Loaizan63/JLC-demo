import { Award, Users, TrendingUp, Shield } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, value: '10+', label: 'Años de experiencia' },
    { icon: Users, value: '200+', label: 'Clientes satisfechos' },
    { icon: TrendingUp, value: '98%', label: 'Tasa de éxito' },
    { icon: Shield, value: '100%', label: 'Confidencialidad' },
  ];

  return (
    <section id="nosotros" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-6">
            Sobre nosotros
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            En <span className="font-semibold text-primary">JLC Grupo Consultor</span> somos tu aliado estratégico en contabilidad y finanzas. Con más de una década de experiencia, nos especializamos en ofrecer soluciones contables integrales y personalizadas que impulsan el crecimiento de tu negocio.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Nuestro equipo de profesionales certificados trabaja con transparencia, precisión y compromiso para que puedas enfocarte en lo que mejor haces: hacer crecer tu empresa.
          </p>
        </div>

        {/* Frase destacada */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 sm:p-12 text-center shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            <blockquote className="relative z-10">
              <p className="text-2xl sm:text-3xl font-semibold text-primary-foreground leading-relaxed">
                "Más de 10 años apoyando empresas con soluciones contables y financieras personalizadas."
              </p>
            </blockquote>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center hover-lift shadow-sm border border-border"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 rounded-full mb-4">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
