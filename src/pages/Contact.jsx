import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ContactForm from "../components/ContactForm";
import AnimatedSection from "../components/AnimatedSection";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const { t } = useLanguage();

  // Highlight scroll to form if requested by CTA
  useEffect(() => {
    if (searchParams.get("quote") || searchParams.get("service")) {
      const element = document.getElementById("form-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [searchParams]);

  return (
    <div className="w-full">
      {/* Page Header */}
      <PageHeader
        title={t("contact.header.title", "Get In Touch")}
        subtitle={t("contact.header.subtitle", "Request a quote or speak with our civil engineering leads about your building vision.")}
      />

      {/* 1. CONTACT DETAIL GRID */}
      <section id="form-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Info Sidebar Column */}
            <div className="lg:col-span-1 space-y-8">
              <AnimatedSection variant="fade-right">
                <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">
                  {t("contact.info.tag", "Connect With Us")}
                </span>
                <h2 className="text-3xl font-extrabold text-primary uppercase mb-4">
                  {t("contact.info.title", "Contact Information")}
                </h2>
                <div className="w-12 h-1 bg-accent mb-6" />
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {t("contact.info.desc", "Visit our Mogadishu headquarters or use the phone and email channels below to speak with an estimator directly.")}
                </p>
              </AnimatedSection>

              {/* Info Items Stack */}
              <div className="space-y-6">
                
                {/* Office Location */}
                <AnimatedSection variant="fade-right" delay={0.1} className="flex gap-4 p-5 rounded-lg bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-accent/20 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 stroke-[2] text-[#0B3B5A]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wide">
                      {t("contact.info.office", "Main Office")}
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1 font-sans">
                      {t("contact.info.address", "Suite 506, Waaberi Mall, Makkah Al Mukarramah Ave. Mogadishu, Somalia")}
                    </p>
                  </div>
                </AnimatedSection>

                {/* Telephone */}
                <AnimatedSection variant="fade-right" delay={0.15} className="flex gap-4 p-5 rounded-lg bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-accent/20 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 stroke-[2] text-[#0B3B5A]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wide">
                      {t("contact.info.call", "Call Directly")}
                    </h4>
                    <a href="tel:+252610907050" className="text-slate-600 text-xs font-semibold block mt-1 hover:text-accent transition-colors font-sans">
                      +252 61 0907050
                    </a>
                  </div>
                </AnimatedSection>

                {/* Email Support */}
                <AnimatedSection variant="fade-right" delay={0.2} className="flex gap-4 p-5 rounded-lg bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-accent/20 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 stroke-[2] text-[#0B3B5A]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wide">
                      {t("contact.info.email", "General Inquiries")}
                    </h4>
                    <a href="mailto:info@tarkiib.com" className="text-slate-600 text-xs font-semibold block mt-1 hover:text-accent transition-colors font-sans">
                      info@tarkiib.com
                    </a>
                  </div>
                </AnimatedSection>

                {/* Working Hours */}
                <AnimatedSection variant="fade-right" delay={0.25} className="flex gap-4 p-5 rounded-lg bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-accent/20 text-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 stroke-[2] text-[#0B3B5A]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-sm uppercase tracking-wide">
                      {t("contact.info.hours", "Office Hours")}
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1 font-sans">
                      {t("contact.info.hoursDesc", "Saturday – Thursday: 8:00 AM – 5:00 PM | Friday: Closed")}
                    </p>
                  </div>
                </AnimatedSection>

              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <AnimatedSection variant="fade-left">
                <ContactForm />
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* 2. GOOGLE MAP SECTION */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <AnimatedSection variant="fade-up">
              <h3 className="text-2xl font-extrabold text-primary uppercase">
                {t("contact.map.title", "Office Location Map")}
              </h3>
              <div className="w-12 h-1 bg-accent mx-auto mt-3 mb-4" />
              <p className="text-slate-500 text-sm">
                {t("contact.map.desc", "Our main office is situated on Makkah Al Mukarramah Road inside Waaberi Mall. Come visit us for a detailed design brief.")}
              </p>
            </AnimatedSection>
          </div>

          {/* Interactive Map Wrapper */}
          <AnimatedSection variant="scale-in" className="rounded-xl overflow-hidden shadow-lg border border-slate-200 bg-white p-2">
            <div className="w-full aspect-[21/9] min-h-[350px] bg-slate-100 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.757049442084!2d45.31835777490075!3d2.039641797941913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3d07bfb42b6a9dd3%3A0xc07a82b4b45fcbd9!2sMakkah%20Al%20Mukarramah%20Rd%2C%20Mogadishu!5e0!3m2!1sen!2sso!4v1719150000000!5m2!1sen!2sso"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tarkiib Construction Mogadishu Location Map"
              ></iframe>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
