// Portada del home: biohazard animado, foto del gym y llamados a la acción.
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronDown, MapPin, Search } from "lucide-react";
import { BiohazardIcon } from "./BiohazardIcon";
import { usePauseOffscreen } from "./usePauseOffscreen";
import gymPhoto from "@/assets/img-bunker/imagen4.jpg";

type Props = {
  onNavigate: (sectionId: string) => void;
};

const TITLE_LINES = ["DESATA", "TU MUTACIÓN"];

const STATS = [
  { value: 2, suffix: "", label: "Sedes en Cochabamba" },
  { value: 15, prefix: "+", label: "Años forjando atletas" },
  { value: 7, suffix: "", label: "Días a la semana" },
  { value: 100, suffix: "%", label: "Actitud mutante" },
];

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

export function HomeHero({ onNavigate }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  usePauseOffscreen(sectionRef);

  // Parallax con el scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // El símbolo sigue un poco al mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const handleMouse = (e: React.MouseEvent) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 40);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 40);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouse}
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-black pb-28 pt-28"
    >
      {/* Foto de fondo */}
      <motion.div style={{ y: reduce ? 0 : bgY }} className="absolute inset-0 -top-10">
        <img
          src={gymPhoto}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-35 grayscale"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/60" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-primary/10 to-transparent" />

      {/* Biohazard de fondo en móvil */}
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 md:hidden">
        <BiohazardIcon title="" className="h-full w-full animate-spin-slow text-primary/20" />
      </div>

      {/* Biohazard gigante */}
      <div className="pointer-events-none absolute -right-48 top-1/2 hidden -translate-y-1/2 md:block lg:-right-24 xl:right-0">
      <motion.div style={{ x: sx, y: sy }}>
        <div className="relative h-[520px] w-[520px] lg:h-[620px] lg:w-[620px]">
          {[0, 1.2, 2.4].map((d) => (
            <span
              key={d}
              className="absolute inset-[18%] animate-ripple rounded-full border-2 border-primary/40"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
          {/* Brillo estático detrás del símbolo (un filtro sobre algo que gira se recalcula en cada frame) */}
          <div className="absolute inset-[22%] rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute inset-0 animate-spin-reverse rounded-full border border-dashed border-primary/25" />
          <div className="absolute inset-[8%] rounded-full border border-primary/15" />
          <motion.div
            initial={reduce ? false : { scale: 0.3, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-[14%]"
          >
            <div className="h-full w-full animate-spin-slow">
              <BiohazardIcon className="h-full w-full animate-toxic-pulse text-primary" />
            </div>
          </motion.div>
        </div>
      </motion.div>
      </div>

      {/* Contenido */}
      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: fade }}
        className="container relative z-10 mx-auto px-4"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-3 border-l-4 border-primary bg-primary/10 py-2 pl-3 pr-4 backdrop-blur-sm"
          >
            <BiohazardIcon className="h-5 w-5 text-primary md:hidden" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-primary sm:text-sm">
              Leave humanity behind
            </span>
          </motion.div>

          <h1 className="font-display uppercase leading-[0.88]">
            {TITLE_LINES.map((line, li) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.35 + li * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    li === 0
                      ? "block text-[17vw] text-foreground sm:text-8xl lg:text-[9rem]"
                      : "block text-[13vw] text-toxic sm:text-7xl lg:text-[7.5rem]"
                  }
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-6 max-w-xl text-base text-foreground/75 sm:text-lg"
          >
            Dos laboratorios de fuerza en el corazón de Cochabamba. Equipos de
            alto rendimiento, ambiente brutal y una comunidad que no acepta
            excusas. <span className="font-semibold text-primary">Aquí no se entrena: se evoluciona.</span>
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <button
              onClick={() => onNavigate("planes")}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden bg-primary px-8 py-4 font-display text-xl uppercase tracking-wide text-black shadow-[0_0_30px_hsl(48_100%_55%/0.45)] transition-transform hover:-translate-y-0.5 active:translate-y-0 [clip-path:polygon(0_0,100%_0,100%_70%,92%_100%,0_100%)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Ver planes
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => onNavigate("unete-ahora")}
              className="group inline-flex items-center justify-center gap-2 border-2 border-primary/60 bg-black/40 px-8 py-4 font-display text-xl uppercase tracking-wide text-primary backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary/10"
            >
              <Search className="h-5 w-5" />
              Consultar membresía
            </button>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/60"
          >
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" /> Mutant Bunker
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" /> Mutant Arsenal
            </span>
          </motion.div>
        </div>

        {/* Estadísticas */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-14 grid max-w-3xl grid-cols-2 border border-primary/20 bg-black/50 backdrop-blur-md sm:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`group relative px-5 py-5 transition-colors hover:bg-primary/10 ${
                i > 0 ? "sm:border-l sm:border-primary/20" : ""
              } ${i % 2 === 1 ? "border-l border-primary/20 sm:border-l" : ""} ${
                i > 1 ? "border-t border-primary/20 sm:border-t-0" : ""
              }`}
            >
              <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              <div className="font-display text-4xl text-primary sm:text-5xl">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-foreground/60">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <button
        onClick={() => onNavigate("unete-ahora")}
        className="absolute bottom-10 left-1/2 z-10 hidden md:flex -translate-x-1/2 flex-col items-center gap-1 text-primary/70 transition-colors hover:text-primary"
        aria-label="Bajar"
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </button>
    </section>
  );
}
