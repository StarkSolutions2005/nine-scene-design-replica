import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ReceiptText,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/landing/Reveal";
import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";

/*
 * PLANTILLA MAESTRA. Los marcadores entre corchetes ([NOMBRE_EMPRESA], [CIUDAD]...)
 * se sustituyen después de forma automática: no los cambies ni los borres.
 */
const WHATSAPP_URL =
  "https://wa.me/34[TELEFONO_SIN_ESPACIOS]?text=Hola,%20quiero%20pedir%20informaci%C3%B3n%20o%20presupuesto";
const PHONE_URL = "tel:+34[TELEFONO_SIN_ESPACIOS]";
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80";

const PAGE_TITLE = "[NOMBRE_EMPRESA] · [SECTOR] en [CIUDAD]";
const PAGE_DESCRIPTION =
  "[NOMBRE_EMPRESA]: servicio de [SECTOR] en [CIUDAD]. Trato directo, presupuesto claro y respuesta rápida por WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const pillars = [
  { icon: Users, title: "Trato directo", text: "Hablas siempre con el equipo" },
  { icon: MapPin, title: "En [CIUDAD]", text: "Servicio cercano y rápido" },
  { icon: ReceiptText, title: "Presupuesto claro", text: "Sin sorpresas ni letra pequeña" },
  { icon: BadgeCheck, title: "Calidad contrastada", text: "Clientes reales satisfechos" },
];

const steps = [
  {
    icon: MessageCircle,
    title: "Nos escribes",
    text: "Cuéntanos qué necesitas por WhatsApp o llamada en 30 segundos.",
  },
  {
    icon: Sparkles,
    title: "Te asesoramos",
    text: "Revisamos tu caso y te damos una propuesta clara y sin compromiso.",
  },
  {
    icon: Zap,
    title: "Lo resolvemos",
    text: "Nos encargamos de todo con la máxima rapidez y profesionalidad.",
  },
];

const secondaryServices = [
  { number: "02", title: "[SERVICIO_2_TITULO]", text: "[SERVICIO_2_DESC]" },
  { number: "03", title: "[SERVICIO_3_TITULO]", text: "[SERVICIO_3_DESC]" },
];

const reviews = ["[RESENA_1]", "[RESENA_2]"];

function Stars({ className = "size-4" }: { className?: string }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label="5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${className} fill-gold text-gold`} aria-hidden="true" />
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      {/* 1. Header flotante */}
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-border bg-background/70 px-3 py-2.5 shadow-soft backdrop-blur-xl sm:px-4">
          <a href="#inicio" className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-night text-whatsapp">
              <Zap className="size-4.5 fill-current" aria-hidden="true" />
            </span>
            <span className="truncate text-[15px] font-extrabold tracking-tight">
              [NOMBRE_EMPRESA]
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <a
              href={PHONE_URL}
              className="hidden items-center gap-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground sm:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              [TELEFONO]
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-bold text-whatsapp-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section id="inicio" className="bg-mesh-hero relative px-5 pt-28 pb-16 sm:px-6 sm:pt-36 lg:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="min-w-0">
              <Reveal>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-semibold text-foreground/80 shadow-soft backdrop-blur-md sm:text-sm">
                  <span className="relative flex size-2">
                    <span className="animate-pulse-dot absolute inline-flex size-full rounded-full bg-whatsapp" />
                    <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
                  </span>
                  Disponibles en [CIUDAD] · Respuesta rápida
                </span>
              </Reveal>
              <Reveal delay={90}>
                <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-extrabold text-balance [overflow-wrap:anywhere] sm:text-6xl lg:text-[4.25rem]">
                  [TITULAR_PRINCIPAL]
                </h1>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  En [NOMBRE_EMPRESA] combinamos profesionalidad, trato cercano y rapidez para
                  ofrecer el mejor servicio de [SECTOR] en [CIUDAD].
                </p>
              </Reveal>
              <Reveal delay={270}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-whatsapp px-5 py-4 text-base font-bold whitespace-nowrap text-whatsapp-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <WhatsAppIcon className="size-5" />
                    Pedir presupuesto por WhatsApp
                  </a>
                  <a
                    href={PHONE_URL}
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-input bg-background/70 px-5 py-4 text-base font-bold whitespace-nowrap backdrop-blur-md transition-colors duration-300 hover:border-foreground/30 hover:bg-background"
                  >
                    <Phone className="size-4.5" aria-hidden="true" />
                    Llamar al [TELEFONO]
                  </a>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <div className="mt-7 flex items-center gap-3 text-sm font-medium text-muted-foreground">
                  <Stars />
                  <span>Valoraciones reales verificadas en Google Maps</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:[perspective:1600px]">
              <div className="relative rounded-[2rem] border border-border bg-card p-2.5 shadow-float transition-transform duration-700 ease-out lg:[transform:rotateY(-7deg)_rotateX(3deg)] lg:hover:[transform:rotateY(0deg)_rotateX(0deg)]">
                <div className="relative overflow-hidden rounded-[1.5rem]">
                  <img
                    src={HERO_IMAGE}
                    alt="Espacio de trabajo profesional y luminoso de [NOMBRE_EMPRESA]"
                    width={1400}
                    height={1050}
                    fetchPriority="high"
                    className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-background/40 bg-background/75 px-3.5 py-2 text-sm font-bold shadow-soft backdrop-blur-md">
                    <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
                    4.9 / 5 en Google
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-background/40 bg-background/75 px-3.5 py-2 text-sm font-bold shadow-soft backdrop-blur-md">
                    <Clock className="size-4" aria-hidden="true" />
                    Atención directa sin esperas
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3. Pilares de confianza */}
        <section className="border-y border-border bg-pearl px-5 py-10 sm:px-6 sm:py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 80}>
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-background shadow-soft">
                    <pillar.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold tracking-tight">{pillar.title}</p>
                    <p className="text-sm text-muted-foreground">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. Servicios (Bento) */}
        <section className="px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="max-w-2xl">
                <h2 className="text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl">
                  Especialistas en [SECTOR]
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Soluciones a medida, hechas con cuidado y pensadas para que no tengas que
                  preocuparte de nada.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
              <Reveal className="lg:col-span-2 lg:row-span-2">
                <article className="bg-mesh-night hover-lift relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-night-foreground sm:p-10 lg:min-h-[28rem]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-6 right-4 text-[11rem] leading-none font-extrabold text-night-foreground/5 select-none sm:text-[15rem]"
                  >
                    01
                  </span>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-night-foreground/10 bg-night-foreground/5 px-3 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm">
                    <span className="size-1.5 rounded-full bg-whatsapp" />
                    Servicio principal
                  </span>
                  <div className="relative mt-16">
                    <h3 className="text-3xl leading-tight font-extrabold [overflow-wrap:anywhere] sm:text-4xl">
                      [SERVICIO_1_TITULO]
                    </h3>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-night-foreground/70">
                      [SERVICIO_1_DESC]
                    </p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-8 inline-flex items-center gap-2 rounded-full border border-night-foreground/15 bg-night-foreground/5 px-5 py-3 text-sm font-bold backdrop-blur-sm transition-colors duration-300 hover:bg-night-foreground/10"
                    >
                      Consultar por WhatsApp
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>

              {secondaryServices.map((service, i) => (
                <Reveal key={service.number} delay={120 + i * 120}>
                  <article className="hover-lift relative flex h-full min-h-52 flex-col justify-end overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft hover:border-foreground/15">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-4 right-4 text-[8rem] leading-none font-extrabold text-foreground/5 select-none"
                    >
                      {service.number}
                    </span>
                    <h3 className="relative text-2xl leading-tight font-extrabold [overflow-wrap:anywhere]">
                      {service.title}
                    </h3>
                    <p className="relative mt-3 leading-relaxed text-muted-foreground">
                      {service.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cómo trabajamos */}
        <section className="bg-pearl px-5 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl">
                  Cómo trabajamos
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Tres pasos sencillos. Sin formularios eternos ni esperas.
                </p>
              </div>
            </Reveal>

            <ol className="relative mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
              <span
                aria-hidden="true"
                className="absolute top-14 right-[16%] left-[16%] hidden h-px bg-linear-to-r from-transparent via-foreground/20 to-transparent md:block"
              />
              {steps.map((step, i) => (
                <li key={step.title}>
                  <Reveal delay={i * 140} className="h-full">
                    <div className="hover-lift relative h-full rounded-[2rem] border border-border bg-card p-7 shadow-soft sm:p-8">
                      <div className="flex items-center justify-between">
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-night text-night-foreground">
                          <step.icon className="size-6" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-bold text-muted-foreground">
                          Paso {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-7 text-2xl font-extrabold">{step.title}</h3>
                      <p className="mt-2.5 leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Prueba social */}
        <section className="bg-mesh-night px-5 py-20 text-night-foreground sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <Stars className="size-6 drop-shadow-[0_0_10px_var(--gold)]" />
                <h2 className="mt-6 text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl">
                  La confianza de quienes ya trabajan con nosotros
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-6">
              {reviews.map((review, i) => (
                <Reveal key={review} delay={i * 140}>
                  <figure className="flex h-full flex-col rounded-[2rem] border border-night-foreground/10 bg-night-foreground/5 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-night-foreground/20 hover:bg-night-foreground/[0.07] sm:p-10">
                    <Quote className="size-9 fill-whatsapp/20 text-whatsapp" aria-hidden="true" />
                    <blockquote className="mt-6 flex-1 text-xl leading-relaxed font-medium [overflow-wrap:anywhere] sm:text-2xl">
                      “{review}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-3 border-t border-night-foreground/10 pt-6 text-sm text-night-foreground/70">
                      <BadgeCheck className="size-5 shrink-0 text-whatsapp" aria-hidden="true" />
                      Cliente verificado en Google Maps
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Bloque final de conversión */}
        <section className="px-5 py-20 sm:px-6 sm:py-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="bg-mesh-night relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center text-night-foreground shadow-float sm:px-12 sm:py-24">
              <div className="relative mx-auto flex max-w-3xl flex-col items-center">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-night-foreground/10 bg-night-foreground/5 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-sm">
                  <span className="relative flex size-2">
                    <span className="animate-pulse-dot absolute inline-flex size-full rounded-full bg-whatsapp" />
                    <span className="relative inline-flex size-2 rounded-full bg-whatsapp" />
                  </span>
                  Disponibles hoy
                </span>
                <h2 className="mt-7 text-4xl leading-[1.03] font-extrabold text-balance sm:text-6xl">
                  ¿Listo para empezar? Hablemos hoy mismo
                </h2>
                <p className="mt-5 text-lg text-night-foreground/70">
                  Resolvemos tus dudas al momento desde [CIUDAD]
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-whatsapp px-8 py-5 text-lg font-bold text-whatsapp-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
                >
                  <WhatsAppIcon className="size-6" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="border-t border-border px-5 pt-8 pb-28 sm:px-6 sm:pb-10">
        <p className="mx-auto max-w-6xl text-center text-sm leading-relaxed text-muted-foreground">
          [NOMBRE_EMPRESA] · [SECTOR] en [CIUDAD] · Teléfono: [TELEFONO] · © 2026 Todos los
          derechos reservados.
        </p>
      </footer>

      {/* 9. Botón flotante de WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp"
        className="animate-pulse-ring fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition-transform duration-300 hover:scale-110 sm:right-6 sm:bottom-6 sm:size-16"
      >
        <WhatsAppIcon className="size-7 sm:size-8" />
      </a>
    </div>
  );
}
