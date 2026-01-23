import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    servicios: [
      'Outsourcing Empresarial',
      'Asesoría tributaria',
      'Planeación financiera',
      'Nómina y cumplimiento',
      'Auditorías internas',
    ],
    empresa: [
      'Sobre nosotros',
      'Nuestro equipo',
      'Casos de éxito',
      'Aviso de privacidad',
      'Términos y condiciones',
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">

              <div>
                <div className="font-bold text-lg">JLC Grupo Consultor</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-4">
              Tu aliado estratégico en contabilidad y finanzas. Soluciones integrales para el crecimiento de tu empresa.
            </p>
            {/*<div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>*/}
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link, index) => (
                <li key={index}>
                  <a
                    href="#servicios"
                    className="text-primary-foreground/70 hover:text-accent text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-accent text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70">
                  Cali, Colombia
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="tel:+573013603652"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  +57 301 360 3652
                </a>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:info@jlcgrupoconsultor.com.co"
                  className="text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  info@jlcgrupoconsultor.com.co
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-primary-foreground/60 text-sm text-center sm:text-left">
              © {currentYear} JLC Grupo Consultor. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="https://xendigital.co/#/privacidad"
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Aviso de Privacidad
              </a>
              <a
                href="https://xendigital.co/#/terminos"
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Términos de Uso
              </a>
              <a
                href="https://xendigital.co"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
                aria-label="Diseñado por Xen Digital"
              >
                <img
                  src="https://xendigital.co/assets/designed.png"
                  alt="Diseñado por Xen"
                  title="Diseñado por Xen Digital"
                  className="h-8 sm:h-10 md:h-12 w-auto opacity-90 group-hover:opacity-100 transition-opacity transform group-hover:scale-105"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
