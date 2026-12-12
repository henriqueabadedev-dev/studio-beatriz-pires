import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CLIENT_LOOKS,
  FAQS,
  HIGHLIGHTS,
  INSTAGRAM_URL,
  JOURNEY_STEPS,
  MARQUEE_ITEMS,
  SERVICES,
  WHATSAPP_URL,
  type ClientLook,
  type ServiceCategory,
} from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const HERO_WORDS = ['Beleza', 'que', 'começa', 'de', 'dentro', 'pra', 'fora.'];

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>('todos');
  const [selectedLook, setSelectedLook] = useState<ClientLook | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLook(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Top scroll progress bar
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        });
      }

      // 2. Hero split-word mask reveal + supporting copy stagger
      gsap.from('.hero-word', {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.06,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        delay: 0.35,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 3. Hero background image parallax scrub
      gsap.to('.hero-bg-parallax', {
        yPercent: 16,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // 4. Client lookbook curtain clip-path reveal
      gsap.utils.toArray<HTMLElement>('.curtain-reveal').forEach((el, idx) => {
        gsap.from(el, {
          clipPath: 'inset(14% 0% 0% 0%)',
          opacity: 0,
          y: 36,
          duration: 1,
          delay: (idx % 2) * 0.1,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 5. Subtle opposing parallax on staggered columns
      gsap.utils.toArray<HTMLElement>('.parallax-col-up').forEach((el) => {
        gsap.to(el, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.parallax-col-down').forEach((el) => {
        gsap.to(el, {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      // 6. Standard section reveals
      gsap.utils.toArray<HTMLElement>('.section-reveal').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 7. Highlight cards stagger
      gsap.from('.highlight-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.highlights-grid',
          start: 'top 86%',
          once: true,
        },
      });

      // 8. Animated stat counter for 737+
      const counterEl = document.querySelector<HTMLElement>('.stat-counter');
      if (counterEl) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 737,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: counterEl,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            counterEl.textContent = `${Math.round(obj.val)}+`;
          },
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF7F2] text-[#1A1412]">
      {/* Scroll progress hairline */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left scale-x-0 bg-[#B58463]"
        aria-hidden="true"
      />

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#1A1412]/10 text-[#1A1412] py-3.5'
            : 'bg-transparent text-[#FAF7F2] py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          <a
            href="#inicio"
            className="font-display text-2xl md:text-[1.75rem] font-medium tracking-tight"
          >
            Studio Beatriz Pires
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-8 text-sm font-medium"
          >
            <a
              href="#clientes"
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              Clientes
            </a>
            <a
              href="#experiencia"
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              Experiência
            </a>
            <a
              href="#servicos"
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              Serviços
            </a>
            <a
              href="#studio"
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              O Studio
            </a>
            <a
              href="#contato"
              className="opacity-85 hover:opacity-100 transition-opacity"
            >
              Contato
            </a>
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
              scrolled
                ? 'bg-[#1A1412] text-[#FAF7F2] hover:bg-[#332824]'
                : 'bg-[#FAF7F2] text-[#1A1412] hover:bg-[#F2ECE3]'
            }`}
          >
            Agendar horário
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Full-bleed Hero with Parallax & Split-Word Reveal */}
        <section
          id="inicio"
          className="relative flex min-h-[100dvh] items-end overflow-hidden bg-[#1A1412]"
        >
          <img
            src="/images/hero-editorial.jpg"
            alt="Maquiagem luminosa e penteado sofisticado no Studio Beatriz Pires em Irecê"
            className="hero-bg-parallax absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/90 via-[#1A1412]/35 to-[#1A1412]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-6 pb-14 pt-32 md:flex-row md:items-end md:px-12 md:pb-20">
            <div className="max-w-3xl">
              <p className="hero-reveal mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#E6C7AF]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Irecê, Bahia · Maquiagem &amp; Cabelo
              </p>

              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal leading-[0.95] tracking-[-0.03em] text-[#FAF7F2]">
                <span className="sr-only">
                  Beleza que começa de dentro pra fora.
                </span>
                <span
                  aria-hidden="true"
                  className="flex flex-wrap gap-x-[0.26em] gap-y-1"
                >
                  {HERO_WORDS.map((word, idx) => (
                    <span
                      key={idx}
                      className="inline-block overflow-hidden pb-1"
                    >
                      <span className="hero-word inline-block">{word}</span>
                    </span>
                  ))}
                </span>
              </h1>

              <p className="hero-reveal mt-6 max-w-xl text-base md:text-lg leading-relaxed text-[#FAF7F2]/85">
                Produções autorais para noivas, formaturas e momentos que pedem
                pele luminosa, penteados elegantes e cuidado genuíno.
              </p>

              <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B58463] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-all hover:-translate-y-0.5 hover:bg-[#9C6D4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
                >
                  Agendar pelo WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#clientes"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                >
                  Ver produções reais
                </a>
              </div>
            </div>

            <div className="hero-reveal hidden md:block text-right text-xs text-[#FAF7F2]/70">
              <p className="font-medium text-[#E6C7AF]">Terça a Sábado</p>
              <p className="mt-1 tabular-nums">(74) 98804-2761</p>
            </div>
          </div>
        </section>

        {/* Editorial Marquee Ribbon */}
        <div
          className="marquee-wrapper overflow-hidden border-y border-[#1A1412]/10 bg-[#F2ECE3] py-4"
          aria-label="Especialidades do Studio Beatriz Pires"
        >
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="mx-6 inline-flex items-center gap-6 font-display text-xl italic text-[#1A1412]/85"
              >
                {item}
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#B58463]"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>

        {/* Layer 1: Client Showcase & Lookbook */}
        <section
          id="clientes"
          className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
        >
          <div className="section-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#9C6D4E]">
                Portfólio &amp; Clientes
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1412]">
                Cada produção nasce da sua história e do seu momento
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C534E]">
              Clique em qualquer produção abaixo para ver detalhes da
              preparação de pele, olhos, penteado e duração.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-12">
            {CLIENT_LOOKS.map((look, index) => (
              <article
                key={look.id}
                className={`curtain-reveal group ${
                  index % 2 === 1 ? 'md:mt-14 parallax-col-up' : 'parallax-col-down'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedLook(look)}
                  className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B58463]"
                >
                  <div className="img-frame relative aspect-[4/5] rounded-2xl">
                    <img
                      src={look.image}
                      alt={look.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute top-4 left-4 rounded-full bg-[#FAF7F2]/92 px-3.5 py-1 text-xs font-medium text-[#1A1412] backdrop-blur-sm">
                      {look.category}
                    </span>
                    <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#1A1412] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      Ver detalhes
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl md:text-3xl font-medium text-[#1A1412] group-hover:text-[#9C6D4E] transition-colors">
                      {look.title}
                    </h3>
                    <span className="shrink-0 text-xs font-medium text-[#5C534E]">
                      {look.occasion}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#5C534E]">
                    {look.summary}
                  </p>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Layer 2: Interactive Client Journey */}
        <section
          id="experiencia"
          className="bg-[#1A1412] text-[#FAF7F2] py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="section-reveal max-w-2xl">
              <p className="text-sm font-medium text-[#E6C7AF]">
                A Experiência no Studio
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-normal tracking-[-0.02em]">
                Como construímos a sua produção em 4 etapas
              </h2>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Step Selector */}
              <div className="space-y-3 lg:col-span-6">
                {JOURNEY_STEPS.map((step, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full rounded-2xl border p-6 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#B58463] bg-[#FAF7F2]/8'
                          : 'border-[#FAF7F2]/10 bg-transparent hover:border-[#FAF7F2]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="font-display text-2xl tabular-nums text-[#E6C7AF]">
                            {step.number}
                          </span>
                          <div>
                            <h3 className="text-lg font-medium text-[#FAF7F2]">
                              {step.title}
                            </h3>
                            <p className="text-xs text-[#FAF7F2]/60">
                              {step.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform ${
                            isActive
                              ? 'text-[#E6C7AF] rotate-45'
                              : 'text-[#FAF7F2]/40'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Detail Card */}
              <div className="section-reveal rounded-3xl border border-[#FAF7F2]/12 bg-[#241C19] p-8 md:p-12 lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#B58463]/20 px-4 py-1.5 text-xs font-medium text-[#E6C7AF] tabular-nums">
                  Etapa {JOURNEY_STEPS[activeStep].number} de 04
                </span>
                <h3 className="mt-6 font-display text-3xl md:text-4xl font-normal text-[#FAF7F2]">
                  {JOURNEY_STEPS[activeStep].title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#FAF7F2]/80">
                  {JOURNEY_STEPS[activeStep].description}
                </p>

                <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-[#FAF7F2]/10">
                  <div
                    className="h-full bg-[#B58463] transition-all duration-500"
                    style={{
                      width: `${((activeStep + 1) / JOURNEY_STEPS.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F2]/10 pt-6">
                  <p className="text-sm text-[#FAF7F2]/65">
                    Atendimento individual ou para grupos de formandas e madrinhas.
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E6C7AF] hover:underline"
                  >
                    Tirar dúvidas no WhatsApp
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Layer 3: Services & Specialties */}
        <section
          id="servicos"
          className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
        >
          <div className="section-reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#9C6D4E]">
                Especialidades do Studio
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1412]">
                Maquiagem e cabelo pensados para a sua essência
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar serviços"
              className="inline-flex rounded-full bg-[#F2ECE3] p-1"
            >
              {(
                [
                  { id: 'todos', label: 'Todos' },
                  { id: 'maquiagem', label: 'Maquiagem' },
                  { id: 'cabelo', label: 'Cabelo' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`rounded-full px-5 py-2 text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-[#1A1412] text-[#FAF7F2]'
                      : 'text-[#5C534E] hover:text-[#1A1412]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="section-reveal grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="img-frame aspect-[3/4] rounded-2xl parallax-col-down">
                <img
                  src="/images/service-makeup.jpg"
                  alt="Maquiagem editorial com pele iluminada e olhos em tons bronze"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="img-frame mt-8 aspect-[3/4] rounded-2xl parallax-col-up">
                <img
                  src="/images/service-hair.jpg"
                  alt="Penteado coque baixo elegante com ondas suaves"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="section-reveal divide-y divide-[#1A1412]/10 lg:col-span-7 lg:pl-8">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="group py-7 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl font-medium text-[#1A1412] group-hover:text-[#9C6D4E] transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-xs text-[#5C534E] tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.duration}
                      </span>
                      <span className="rounded-full bg-[#F2ECE3] px-3 py-1 text-xs font-medium text-[#5C534E]">
                        {service.tag}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-[#5C534E]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Layer 4: Studio Atmosphere with Overlapping Editorial Card */}
        <section id="studio" className="bg-[#F2ECE3] py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-12 lg:grid-cols-12 lg:items-center">
            <div className="section-reveal relative lg:col-span-6">
              <div className="img-frame aspect-[4/3] rounded-2xl">
                <img
                  src="/images/studio-atmosphere.jpg"
                  alt="Interior acolhedor e elegante do Studio Beatriz Pires"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 rounded-2xl bg-[#1A1412] p-6 text-[#FAF7F2] shadow-xl sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-xs">
                <p className="font-display text-xl italic text-[#E6C7AF]">
                  “Beleza que começa de dentro pra fora.”
                </p>
                <p className="mt-2 text-xs text-[#FAF7F2]/70">
                  Studio Beatriz Pires · Irecê, Bahia
                </p>
              </div>
            </div>

            <div className="section-reveal lg:col-span-6 lg:pl-10">
              <p className="text-sm font-medium text-[#9C6D4E]">
                O Studio em Irecê-BA
              </p>
              <h2 className="mt-2 font-display text-4xl md:text-5xl font-normal tracking-[-0.02em] text-[#1A1412]">
                Um espaço pensado para você desacelerar e se sentir única
              </h2>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#5C534E]">
                Cada atendimento une técnica apurada, produtos selecionados e
                escuta atenta. Do cuidado com os fios à maquiagem de longa
                duração, valorizamos a sua beleza natural sem excessos.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#1A1412]/10 pt-8">
                <div>
                  <p className="font-display text-3xl md:text-4xl font-medium tabular-nums text-[#1A1412]">
                    10,3 mil
                  </p>
                  <p className="mt-1 text-sm text-[#5C534E]">
                    Seguidoras no Instagram
                  </p>
                </div>
                <div>
                  <p className="stat-counter font-display text-3xl md:text-4xl font-medium tabular-nums text-[#1A1412]">
                    737+
                  </p>
                  <p className="mt-1 text-sm text-[#5C534E]">
                    Produções publicadas
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl md:text-4xl font-medium tabular-nums text-[#1A1412]">
                    Ter–Sáb
                  </p>
                  <p className="mt-1 text-sm text-[#5C534E]">
                    Atendimento agendado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Layer 5: Instagram Highlights + FAQ */}
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-12">
          <div className="section-reveal flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-[#9C6D4E]">
                Destaques do Instagram
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-normal tracking-[-0.02em]">
                Explore nossas categorias no @studiobeatrizpires_
              </h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1412] hover:text-[#9C6D4E] transition-colors"
            >
              Ver perfil completo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="highlights-grid mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <a
                key={item.label}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="highlight-card group rounded-2xl border border-[#1A1412]/10 bg-[#FAF7F2] p-6 transition-all hover:border-[#B58463] hover:bg-[#F2ECE3]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-medium text-[#1A1412]">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#5C534E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9C6D4E]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm text-[#5C534E]">{item.detail}</p>
              </a>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="section-reveal mt-24 grid gap-10 border-t border-[#1A1412]/10 pt-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9C6D4E]">
                Dúvidas Frequentes
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-normal tracking-[-0.02em]">
                Tudo o que você precisa saber antes de agendar
              </h2>
            </div>

            <div className="divide-y divide-[#1A1412]/10 lg:col-span-7">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className="py-5 first:pt-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base md:text-lg font-medium text-[#1A1412]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5C534E] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#9C6D4E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 max-w-[60ch] text-sm md:text-base leading-relaxed text-[#5C534E]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer & Booking CTA */}
      <footer
        id="contato"
        className="bg-[#1A1412] text-[#FAF7F2] py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#E6C7AF]">
                Agendamentos &amp; Informações
              </p>
              <h2 className="mt-3 font-display text-4xl md:text-6xl font-normal leading-[1.02] tracking-[-0.02em]">
                Reserve o seu momento no Studio Beatriz Pires
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B58463] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-all hover:-translate-y-0.5 hover:bg-[#9C6D4E]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  (74) 98804-2761
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Seguir no Instagram
                </a>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#FAF7F2]/75 lg:col-span-5 lg:justify-self-end">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#E6C7AF]" aria-hidden="true" />
                Irecê — Bahia
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Calendar
                  className="h-4 w-4 text-[#E6C7AF]"
                  aria-hidden="true"
                />
                Terça-feira a Sábado
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="h-4 w-4 text-[#E6C7AF]" aria-hidden="true" />
                (74) 98804-2761
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#FAF7F2]/12 pt-8 text-xs text-[#FAF7F2]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Studio Beatriz Pires. Todos os
              direitos reservados.
            </p>
            <p>Beleza que começa de dentro pra fora.</p>
          </div>
        </div>
      </footer>

      {/* Client Lookbook Modal */}
      {selectedLook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="look-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A1412]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedLook(null)}
        >
          <div
            className="animate-modal-in relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#FAF7F2] text-[#1A1412] shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedLook(null)}
              aria-label="Fechar detalhes"
              className="absolute top-4 right-4 z-10 rounded-full bg-[#FAF7F2]/90 p-2 text-[#1A1412] transition-colors hover:bg-[#F2ECE3] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/5] bg-[#F2ECE3] md:col-span-5 md:aspect-auto">
              <img
                src={selectedLook.image}
                alt={selectedLook.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:col-span-7 md:p-10">
              <div>
                <span className="rounded-full bg-[#F2ECE3] px-3.5 py-1 text-xs font-medium text-[#9C6D4E]">
                  {selectedLook.occasion}
                </span>
                <h3
                  id="look-modal-title"
                  className="mt-4 font-display text-3xl md:text-4xl font-normal text-[#1A1412]"
                >
                  {selectedLook.title}
                </h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-[#5C534E]">
                  {selectedLook.summary}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#1A1412]/10 pt-6 text-sm">
                  <div>
                    <dt className="font-medium text-[#1A1412]">Pele</dt>
                    <dd className="text-[#5C534E]">{selectedLook.details.pele}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[#1A1412]">Olhos</dt>
                    <dd className="text-[#5C534E]">{selectedLook.details.olhos}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[#1A1412]">Cabelo</dt>
                    <dd className="text-[#5C534E]">
                      {selectedLook.details.cabelo}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[#1A1412]">Duração</dt>
                    <dd className="text-[#5C534E]">
                      {selectedLook.details.duracao}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#332824]"
                >
                  Quero uma produção assim
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
