import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-20">
      {/* Tricolor wave */}
      <div className="h-1.5 tricolor-gradient" />

      <div className="bg-foreground text-background/80">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full tricolor-gradient flex items-center justify-center">
                  <span className="text-white font-bold text-xs">NFL</span>
                </div>
                <span className="font-display font-bold text-lg text-background">
                  Krishi Shakti
                </span>
              </div>
              <p className="text-sm text-background/60 leading-relaxed">
                National Fertilizers Limited – Bathinda Unit. Empowering Indian farmers with quality fertilizers since 1979.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-background mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { label: "Products", to: "/products" },
                  { label: "Farmer Guide", to: "/farmer-guide" },
                  { label: "Government Schemes", to: "/government-schemes" },
                  { label: "About Us", to: "/about" },
                ].map((l) => (
                  <Link key={l.to} to={l.to} className="block text-sm text-background/60 hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-background mb-4 text-sm uppercase tracking-wider">Contact</h4>
              <div className="space-y-3 text-sm text-background/60">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                  <span>NFL Township, Bathinda, Punjab 151003</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-accent" />
                  <span>+91-164-2240091</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-accent" />
                  <span>info@nflbathinda.com</span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="font-semibold text-background mb-4 text-sm uppercase tracking-wider">Certifications</h4>
              <div className="space-y-2 text-sm text-background/60">
                <p>ISO 9001:2015 Certified</p>
                <p>ISO 14001:2015 Certified</p>
                <p>Govt. of India Enterprise</p>
              </div>
            </div>
          </div>

          <div className="border-t border-background/10 mt-10 pt-6 text-center text-xs text-background/40">
            <p>© {new Date().getFullYear()} Krishi Shakti – NFL Bathinda. A Government of India Enterprise. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
