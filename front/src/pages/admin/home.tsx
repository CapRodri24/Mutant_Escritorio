// src/pages/admin/Home.tsx
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Scale,
  Menu,
  X,
  MapPin,
  Phone,
  Globe,
  Clock,
  Facebook,
  Instagram,
  ArrowUp,
} from "lucide-react";
import mutantLogo from "@/assets/mutant-logo.png";

import { CalcularIMC } from "./CalcularIMC";
import { Planes } from "./Planes";
import { PorQueElegirnos } from "./PorQueElegirnos";
import { UneteAhora } from "./UneteAhora";
import { Tienda } from "./Tienda";
import { HomeHero } from "@/components/home/HomeHero";
import { HazardStripe, HazardTape } from "@/components/home/HazardTape";
import { Reveal } from "@/components/home/Reveal";
import { BiohazardIcon } from "@/components/home/BiohazardIcon";
import { usePauseOffscreen } from "@/components/home/usePauseOffscreen";

const WHATSAPP_URL =
  "https://wa.me/59176989991?text=" +
  encodeURIComponent("Hola MUTANT, quiero información para inscribirme 💪");

const NAV_ITEMS = [
  { id: "unete-ahora", label: "Consultar" },
  { id: "planes", label: "Planes" },
  { id: "tienda", label: "Tienda" },
  { id: "imc", label: "Calcular IMC", icon: Scale },
  { id: "porque-elegirnos", label: "Sedes" },
];

const SECTION_IDS = ["inicio", ...NAV_ITEMS.map((n) => n.id)];

const HORARIOS = [
  { dia: "Lunes - Viernes", hora: "6:00 AM - 10:00 PM", nota: "Acceso completo a todas las áreas" },
  { dia: "Sábados", hora: "8:00 AM - 3:00 PM", nota: "Horario especial de fin de semana" },
  { dia: "Domingos", hora: "8:00 AM - 3:00 PM", nota: "Horario especial de fin de semana" },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.33 11.33 0 0 0 5.43 1.38h.01c6.25 0 11.34-5.08 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

function SectionLabel({ index, label }: { index: number; label: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto flex max-w-6xl items-center gap-4 px-4 pt-6">
      <span className="font-display text-2xl text-primary">{String(index).padStart(2, "0")}</span>
      <span className="h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.35em] text-primary/80">
        <BiohazardIcon className="h-4 w-4" title="" />
        {label}
      </span>
    </div>
  );
}

export function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");

  const ctaRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  usePauseOffscreen(ctaRef);
  usePauseOffscreen(footerRef);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección activa en el menú: la última cuyo inicio ya pasó el 40% de la pantalla
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = "inicio";
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (!element) return;
    const offset = 72;
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Barra de progreso de scroll */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-primary shadow-[0_0_12px_hsl(48_100%_55%)]"
      />

      {/* Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-primary/20 bg-black/85 py-2 backdrop-blur-md"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4">
          <button onClick={() => scrollToSection("inicio")} className="group flex items-center" aria-label="Inicio">
            <img
              src={mutantLogo}
              alt="MUTANT Gym"
              className={`transition-all duration-500 group-hover:drop-shadow-[0_0_12px_hsl(48_100%_55%/0.8)] ${
                scrolled ? "h-10" : "h-12 sm:h-14"
              }`}
            />
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive ? "text-primary" : "text-foreground/75 hover:text-primary"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-primary shadow-[0_0_10px_hsl(48_100%_55%)]"
                    />
                  )}
                </button>
              );
            })}
            <button
              onClick={() => scrollToSection("planes")}
              className="group relative ml-3 overflow-hidden bg-primary px-5 py-2.5 font-display text-base uppercase tracking-wide text-black transition-shadow hover:shadow-[0_0_24px_hsl(48_100%_55%/0.6)] [clip-path:polygon(0_0,100%_0,100%_65%,88%_100%,0_100%)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Inscribirse
            </button>
          </nav>

          <button
            className="relative z-50 flex h-11 w-11 items-center justify-center border border-primary/40 text-primary lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-hidden bg-black px-8 lg:hidden"
          >
            <BiohazardIcon className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 animate-spin-slow text-primary/10" />
            <HazardStripe className="absolute left-0 top-0" />
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-baseline gap-4 py-2 text-left font-display text-5xl uppercase ${
                    active === item.id ? "text-primary" : "text-foreground"
                  }`}
                >
                  <span className="text-base text-primary/60">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </motion.button>
              ))}
            </div>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => scrollToSection("planes")}
              className="mt-10 bg-primary py-4 font-display text-2xl uppercase text-black"
            >
              Inscribirse
            </motion.button>
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <div id="inicio">
          <HomeHero onNavigate={scrollToSection} />
        </div>

        <HazardTape tilt="left" className="-mt-6" />

        <section id="unete-ahora" className="relative pt-14">
          <SectionLabel index={1} label="Consulta tu membresía" />
          {/* Sin Reveal: su transform rompería los elementos position:fixed de la sección */}
          <UneteAhora />
        </section>

        <HazardStripe />

        <section id="planes" className="relative pt-14">
          <SectionLabel index={2} label="Planes" />
          <Reveal>
            <Planes />
          </Reveal>
        </section>

        <HazardTape
          tilt="right"
          words={["SUPLEMENTOS", "ROPA", "ACCESORIOS", "POTENCIA TU MUTACIÓN"]}
        />

        <section id="tienda" className="relative pt-14">
          <SectionLabel index={3} label="Tienda" />
          {/* Sin Reveal: su transform rompería los elementos position:fixed de la sección */}
          <Tienda />
        </section>

        <HazardStripe />

        <section id="imc" className="relative pt-14">
          <SectionLabel index={4} label="Calcula tu IMC" />
          <Reveal>
            <CalcularIMC />
          </Reveal>
        </section>

        <HazardStripe />

        <section id="porque-elegirnos" className="relative pt-14">
          <SectionLabel index={5} label="Nuestras sedes" />
          <Reveal>
            <PorQueElegirnos />
          </Reveal>
        </section>

        {/* Llamado final */}
        <section ref={ctaRef} className="grain relative overflow-hidden bg-primary py-20 text-black">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <BiohazardIcon className="h-[520px] w-[520px] animate-spin-slow text-black/10" />
          </div>
          <Reveal className="container relative mx-auto px-4 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.4em]">¿Listo para el cambio?</p>
            <h2 className="font-display text-6xl uppercase leading-[0.9] sm:text-7xl md:text-8xl">
              Tu evolución
              <br />
              empieza hoy
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() => scrollToSection("planes")}
                className="bg-black px-10 py-4 font-display text-xl uppercase text-primary transition-transform hover:-translate-y-1"
              >
                Elegir mi plan
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-4 border-black px-10 py-3 font-display text-xl uppercase transition-colors hover:bg-black hover:text-primary"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Escríbenos
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer ref={footerRef} className="relative overflow-hidden bg-black">
        <HazardStripe className="h-3" />
        <BiohazardIcon className="pointer-events-none absolute -left-32 top-10 h-[480px] w-[480px] animate-spin-reverse text-primary/[0.04]" />

        <div className="container relative mx-auto px-4 py-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div>
              <img src={mutantLogo} alt="MUTANT Gym" className="mb-6 h-16" />
              <p className="mb-6 text-foreground/60">
                Transformando vidas a través del fitness desde 2010. Tu camino
                hacia una vida más saludable y fuerte comienza aquí.
              </p>
              <div className="flex gap-3">
                {[
                  { href: "https://www.facebook.com/p/Mutant-Tabata-GYM-100064005673205/", label: "Facebook", icon: <Facebook className="h-5 w-5" /> },
                  { href: "https://www.instagram.com/mutant_arsenal/", label: "Instagram", icon: <Instagram className="h-5 w-5" /> },
                  { href: "https://www.tiktok.com/@mutant_cbba.bo", label: "TikTok", icon: <TikTokIcon className="h-5 w-5" /> },
                  { href: WHATSAPP_URL, label: "WhatsApp", icon: <WhatsAppIcon className="h-5 w-5" /> },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center border border-primary/30 text-primary transition-all hover:-translate-y-1 hover:bg-primary hover:text-black hover:shadow-[0_0_20px_hsl(48_100%_55%/0.5)]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display mb-6 flex items-center gap-2 text-2xl uppercase text-primary">
                <Phone className="h-5 w-5" />
                Contacto
              </h4>
              <div className="space-y-5 text-foreground/60">
                <div className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="mb-1 font-bold text-foreground">MUTANT BUNKER</p>
                    <p className="text-sm">Av. San Martin entre Sucre y Bolivar, Cochabamba - Bolivia</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="mb-1 font-bold text-foreground">MUTANT ARSENAL</p>
                    <p className="text-sm">
                      Av. Heroinas entre Av. Ayacucho y C. Nataniel Aguirre, Cochabamba - Bolivia
                    </p>
                  </div>
                </div>
                <a href="tel:+59176989991" className="flex items-center gap-3 transition-colors hover:text-primary">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="font-medium">76989991</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display mb-6 flex items-center gap-2 text-2xl uppercase text-primary">
                <Clock className="h-5 w-5" />
                Horarios
              </h4>
              <div className="space-y-3">
                {HORARIOS.map((h) => (
                  <div
                    key={h.dia}
                    className="group border-l-2 border-primary/30 bg-white/[0.03] p-4 transition-all hover:border-primary hover:bg-primary/5"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="font-semibold text-foreground">{h.dia}</span>
                      <span className="font-bold text-primary">{h.hora}</span>
                    </div>
                    <p className="text-sm text-foreground/50">{h.nota}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-primary/15 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <p className="text-center text-sm text-foreground/50 md:text-left">
                © 2026 MUTANT GYM. Todos los derechos reservados.
              </p>
              <div className="flex gap-6 text-sm text-foreground/50">
                <a href="#" className="transition-colors hover:text-primary">Política de Privacidad</a>
                <a href="#" className="transition-colors hover:text-primary">Términos y Condiciones</a>
                <a href="#" className="transition-colors hover:text-primary">FAQ</a>
              </div>
            </div>
            <p className="mt-6 text-center text-sm font-light text-foreground/40">
              Realizado por SPIDERLABS SYSTEMS S.R.L.
            </p>
          </div>
        </div>
      </footer>

      {/* Botones flotantes */}
      <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3">
        <AnimatePresence>
          {scrolled && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Volver arriba"
              className="flex h-11 w-11 items-center justify-center border border-primary/40 bg-black/80 text-primary backdrop-blur transition-colors hover:bg-primary hover:text-black"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-black bg-primary text-black ring-2 ring-primary/60 shadow-[0_0_30px_hsl(48_100%_55%/0.5)] transition-transform hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </a>
      </div>
    </div>
  );
}
