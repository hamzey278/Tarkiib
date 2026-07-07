import { Link } from "react-router-dom";
import { Phone, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { servicesData } from "../data/servicesData";
import logoLight from "../assets/logo-light.svg";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { currentLanguage, t } = useLanguage();

  return (
    <footer className="bg-primary text-white border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Brief */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center group">
              <img 
                src={logoLight} 
                alt="Tarkiib Construction Logo" 
                className="h-9 w-auto transform group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mt-2 font-sans">
              {t("footer.desc", "Somalia's premier construction and engineering partner. Delivering high-quality building construction, civil infrastructure, and design-build solutions.")}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-colors flex items-center justify-center text-white/80" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-colors flex items-center justify-center text-white/80" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-colors flex items-center justify-center text-white/80" aria-label="LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z"></path>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-accent hover:text-primary transition-colors flex items-center justify-center text-white/80" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-accent mb-6">
              {t("footer.links", "Quick Links")}
            </h3>
            <ul className="space-y-3">
              {[
                { name: t("nav.home", "Home"), path: "/" },
                { name: t("nav.about", "About Us"), path: "/about" },
                { name: t("nav.whatWeDo", "What We Do"), path: "/services" },
                { name: t("nav.projects", "Projects"), path: "/projects" },
                { name: t("nav.contact", "Contact"), path: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/75 hover:text-accent transition-colors flex items-center gap-1 group font-sans"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (What We Do) */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-accent mb-6">
              {t("footer.services", "What We Do")}
            </h3>
            <ul className="space-y-3 text-sm text-white/75 font-sans">
              {servicesData.map((s) => {
                const title = currentLanguage === "so" ? (s.titleSo || s.title) : s.title;
                return (
                  <li key={s.id}>
                    <Link to={`/services#${s.id}`} className="hover:text-accent transition-colors">
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4 text-sm">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-accent mb-2">
              {t("footer.addressTitle", "Office Address")}
            </h3>
            <div className="flex gap-3 text-white/75 font-sans">
              <MapPin className="w-5 h-5 text-accent shrink-0" />
              <div>
                <p className="font-semibold text-white">
                  {t("footer.address.mall", "Suite 506, Waaberi Mall")}
                </p>
                <p>
                  {t("footer.address.street", "Makkah Al Mukarramah Ave.")}
                </p>
                <p>
                  {t("footer.address.city", "Mogadishu, Somalia")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white/75 font-sans">
              <Phone className="w-4 h-4 text-accent" />
              <a href="tel:+252610907050" className="hover:text-accent transition-colors">+252 61 0907050</a>
            </div>
            <div className="flex items-center gap-3 text-white/75 font-sans">
              <Mail className="w-4 h-4 text-accent" />
              <a href="mailto:info@tarkiib.com" className="hover:text-accent transition-colors">info@tarkiib.com</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 font-sans">
          <p>&copy; {currentYear} {t("footer.copyright", "Tarkiib Construction. All rights reserved.")}</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-accent transition-colors">{t("footer.privacy", "Privacy Policy")}</a>
            <a href="#" className="hover:text-accent transition-colors">{t("footer.terms", "Terms of Service")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
