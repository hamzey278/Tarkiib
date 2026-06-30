import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection({
  title = "Let's Build Something Extraordinary Together",
  subtitle = "Discuss your next construction project with our experienced team and get professional design suggestions.",
  primaryCtaText = "Get Free Consultation",
  primaryCtaLink = "/contact",
  showSecondary = true
}) {
  return (
    <section className="relative py-20 bg-primary overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent blur-3xl transform -translate-x-1/3 translate-y-1/3" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Animated Accent Bar */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 60 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-1 bg-accent mb-6"
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight max-w-3xl"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-white/85 text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-sans"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <Link to={primaryCtaLink} className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-extrabold tracking-wide uppercase rounded shadow-lg transition-colors flex items-center justify-center gap-2 group"
            >
              {primaryCtaText}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-primary" />
            </motion.button>
          </Link>

          {/* Secondary CTA */}
          {showSecondary && (
            <a href="tel:+252610907050" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold tracking-wide uppercase rounded transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-accent" />
                Call +252 61 0907050
              </motion.button>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
