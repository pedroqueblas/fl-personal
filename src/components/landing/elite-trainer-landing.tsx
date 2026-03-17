import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Dumbbell,
  Flame,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Shirt,
  ShoppingBag,
  Sparkles,
  Star,
  TabletSmartphone,
  Youtube,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { NeonButton } from "@/components/ui/neon-button";
import { Section } from "@/components/ui/section";

const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#resultados", label: "Resultados" },
  { href: "#fl-dark", label: "FL DARK" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

const services = [
  {
    title: "Presencial VIP",
    price: "R$ 499/mês",
    subtitle: "Acompanhamento de elite, olho no detalhe e execução implacável.",
    highlights: [
      "Treino supervisionado e correção técnica",
      "Ajustes semanais com base em performance real",
      "Estratégia de força, hipertrofia e condicionamento",
      "Suporte premium e metas agressivas",
    ],
    icon: Crown,
    cta: "Quero o VIP",
  },
  {
    title: "Consultoria Online",
    price: "R$ 199/mês",
    subtitle: "Liberdade total com planilhas personalizadas e direção clara.",
    highlights: [
      "Planilhas por fase e objetivo",
      "Check-ins e ajustes periódicos",
      "Nutrição estratégica e hábitos de alta performance",
      "Suporte por mensagem e análise de execução",
    ],
    icon: TabletSmartphone,
    cta: "Quero a Online",
  },
] as const;

const transformations = [
  {
    name: "Carlos — -12kg",
    timeframe: "10 semanas",
    quote: "Treino com direção. Resultado sem desculpa.",
    rating: 5,
  },
  {
    name: "Marina — +4kg massa magra",
    timeframe: "12 semanas",
    quote: "Disciplina, método e uma estética absurda.",
    rating: 5,
  },
  {
    name: "Rafa — definição total",
    timeframe: "8 semanas",
    quote: "Planilha afiada. Execução brutal. Evolução constante.",
    rating: 5,
  },
  {
    name: "João — recomposição",
    timeframe: "14 semanas",
    quote: "Mudou meu físico e minha rotina inteira.",
    rating: 5,
  },
] as const;

const apparel = [
  {
    name: "Oversized FL DARK",
    tag: "Drop limitado",
    price: "R$ 169",
    flavor: "Streetwear + treino pesado",
  },
  {
    name: "Regata Cut-Off",
    tag: "Gymrat approved",
    price: "R$ 119",
    flavor: "Respira, segura e impõe presença",
  },
  {
    name: "Moletom Shadow",
    tag: "Noite / Pós-treino",
    price: "R$ 249",
    flavor: "Conforto tático com estética agressiva",
  },
  {
    name: "Boné Neon Mark",
    tag: "Assinatura",
    price: "R$ 99",
    flavor: "O detalhe que fecha o kit",
  },
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="#" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(139,92,246,0.18)]">
            <Dumbbell className="h-5 w-5 text-violet-300" />
          </span>
          <span className="text-sm font-semibold tracking-wide text-zinc-100">
            ELITE COACH
          </span>
          <span className="hidden text-xs font-semibold tracking-widest text-violet-300/90 sm:inline">
            • PERFORMANCE
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <NeonButton href="#contato" icon={<ArrowRight className="h-4 w-4" />}>
            Agendar
          </NeonButton>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-purple-600/25 blur-3xl" />
        <div className="absolute right-[-120px] top-16 h-[420px] w-[420px] rounded-full bg-violet-400/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:56px_56px] opacity-[0.22] grid-fade" />
      </div>

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-zinc-200">
              <Sparkles className="h-4 w-4 text-violet-300" />
              <span>Personal Trainer de Elite</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Alta conversão. Alta performance.</span>
            </div>

            <h1
              className="mt-6 animate-fade-up text-balance text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "90ms" }}
            >
              Físico de respeito.
              <span className="block bg-gradient-to-r from-purple-600 to-violet-300 bg-clip-text text-transparent">
                Mentalidade de aço.
              </span>
            </h1>

            <p
              className="mt-6 animate-fade-up text-pretty text-base leading-7 text-zinc-300 sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              Treinos e estratégia para quem quer subir de nível com método,
              consistência e execução. Sem ruído. Só resultado.
            </p>

            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "230ms" }}
            >
              <NeonButton href="#servicos" icon={<ArrowRight className="h-4 w-4" />}>
                Ver planos
              </NeonButton>
              <NeonButton href="#contato" variant="secondary">
                Falar agora
              </NeonButton>
            </div>

            <div
              className="mt-10 grid animate-fade-up grid-cols-2 gap-3 sm:grid-cols-4"
              style={{ animationDelay: "300ms" }}
            >
              {[
                { label: "Transformações", value: "500+" },
                { label: "Anos de método", value: "12+" },
                { label: "Taxa de retenção", value: "Alta" },
                { label: "Foco", value: "Performance" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur"
                >
                  <div className="text-lg font-semibold text-zinc-50">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="animate-fade-up p-6 sm:p-7" >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-400 text-black shadow-neon">
                    <Flame className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-zinc-50">
                      Avaliação Elite
                    </div>
                    <div className="text-xs text-zinc-400">
                      Rápida, objetiva e estratégica
                    </div>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-200">
                  20 min
                </span>
              </div>

              <div className="mt-6 grid gap-3">
                {[
                  { icon: BadgeCheck, text: "Diagnóstico do físico e postura" },
                  { icon: Star, text: "Plano inicial + metas realistas" },
                  { icon: Dumbbell, text: "Primeiros ajustes no treino" },
                  { icon: Sparkles, text: "Estratégia de hábitos e nutrição" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                  >
                    <item.icon className="h-4 w-4 text-violet-300" />
                    <span className="text-sm text-zinc-200">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <NeonButton href="#contato" icon={<ArrowRight className="h-4 w-4" />}>
                  Agendar avaliação VIP
                </NeonButton>
                <p className="mt-3 text-xs text-zinc-400">
                  Vagas limitadas para manter padrão de acompanhamento.
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Services() {
  return (
    <Section
      id="servicos"
      eyebrow="Catálogo de Serviços"
      title="Escolha o plano. Eu cuido da execução."
      description="Modelos de acompanhamento com estética premium, estrutura clara e foco total em conversão para resultado."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {services.map((item, index) => (
          <GlassCard
            key={item.title}
            className="animate-fade-up p-6 sm:p-8"
          >
            <div
              className="flex items-start justify-between gap-4"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 border border-white/10">
                    <item.icon className="h-5 w-5 text-violet-300" />
                  </span>
                  <h3 className="text-xl font-semibold text-zinc-50">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-300">
                  {item.subtitle}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-2xl font-semibold text-zinc-50">
                  {item.price}
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-400">
                  Cancelamento fácil
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-3">
              {item.highlights.map((text) => (
                <div
                  key={text}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/25 px-4 py-3"
                >
                  <BadgeCheck className="mt-0.5 h-4 w-4 text-violet-300" />
                  <span className="text-sm text-zinc-200">{text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs font-medium text-zinc-400">
                Comece hoje e sinta o upgrade na primeira semana.
              </div>
              <NeonButton href="#contato" icon={<ArrowRight className="h-4 w-4" />}>
                {item.cta}
              </NeonButton>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

function Results() {
  return (
    <Section
      id="resultados"
      eyebrow="Resultados"
      title="Antes e depois que falam por si."
      description="Transformações reais com depoimentos curtos. Método + consistência = estética e performance."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {transformations.map((item, index) => (
          <GlassCard
            key={item.name}
            className="animate-fade-up overflow-hidden"
          >
            <div className="p-5" style={{ animationDelay: `${index * 70}ms` }}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-zinc-50">
                    {item.name}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {item.timeframe}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-violet-300">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-violet-300" />
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800">
                  <div className="absolute left-2 top-2 rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[10px] font-semibold text-zinc-200">
                    Antes
                  </div>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-purple-600/35 to-violet-400/10">
                  <div className="absolute left-2 top-2 rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[10px] font-semibold text-zinc-200">
                    Depois
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-zinc-300">
                “{item.quote}”
              </p>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

function BrandCatalog() {
  return (
    <Section
      id="fl-dark"
      eyebrow="Marca Própria"
      title="FL DARK: estética streetwear, alma gymrat."
      description="Mini-catálogo que vende estilo de vida e performance. Não é só roupa. É postura."
      className="bg-zinc-950/55 border-y border-white/10"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-white/10 bg-black/35 p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-400 text-black shadow-neon">
                <Shirt className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-zinc-50">
                  Drop FL DARK
                </div>
                <div className="text-xs text-zinc-400">
                  Performance, presença e identidade
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {[
                "Modelagem confortável para treino pesado",
                "Detalhes neon e acabamento premium",
                "Peças limitadas para manter exclusividade",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <ShoppingBag className="mt-0.5 h-4 w-4 text-violet-300" />
                  <span className="text-sm text-zinc-200">{text}</span>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <NeonButton href="#contato" icon={<ArrowRight className="h-4 w-4" />}>
                Quero comprar
              </NeonButton>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {apparel.map((item) => (
              <GlassCard key={item.name} className="p-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-purple-600/30 via-black to-violet-400/10">
                  <div className="absolute inset-0 opacity-70 mix-blend-screen">
                    <div className="absolute -left-12 top-8 h-28 w-28 rounded-full bg-violet-400/20 blur-2xl" />
                    <div className="absolute -right-14 bottom-6 h-32 w-32 rounded-full bg-purple-600/20 blur-2xl" />
                  </div>
                  <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-zinc-200">
                    <Sparkles className="h-4 w-4 text-violet-300" />
                    <span>{item.tag}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-50">
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs text-zinc-400">{item.flavor}</div>
                  </div>
                  <div className="shrink-0 text-sm font-semibold text-zinc-50">
                    {item.price}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-400">
                    Frete rápido • Troca fácil
                  </span>
                  <Link
                    href="#contato"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300 transition hover:text-violet-200"
                  >
                    Comprar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Bio() {
  return (
    <Section
      id="sobre"
      eyebrow="Sobre"
      title="Treino sem ego. Só método."
      description="Treinador focado em alta performance, estética e consistência. Estratégia clara, execução agressiva e acompanhamento para quem leva resultado a sério."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <GlassCard className="p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-400 text-black shadow-neon">
                <BadgeCheck className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-zinc-50">
                  Autoridade em transformação
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-300">
                  Minha missão é cortar o excesso e entregar o que funciona.
                  Você recebe treino periodizado, ajustes baseados em dados e
                  uma estratégia que respeita sua rotina — sem perder intensidade
                  e padrão de execução.
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Dumbbell,
                  title: "Treino periodizado",
                  text: "Força, volume e densidade na hora certa.",
                },
                {
                  icon: Sparkles,
                  title: "Nutrição estratégica",
                  text: "O mínimo efetivo com máxima consistência.",
                },
                {
                  icon: Crown,
                  title: "Acompanhamento",
                  text: "Check-ins, ajustes e foco total no processo.",
                },
                {
                  icon: Flame,
                  title: "Execução agressiva",
                  text: "Padrão alto. Sem espaço para desculpas.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4"
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-violet-300" />
                    <div className="text-sm font-semibold text-zinc-50">
                      {item.title}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-zinc-300">{item.text}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-5">
          <div className="grid gap-6">
            <GlassCard className="p-6">
              <div className="text-sm font-semibold text-zinc-50">
                Pronto para subir o padrão?
              </div>
              <div className="mt-2 text-sm leading-6 text-zinc-300">
                Se você quer uma rotina que encaixa, mas entrega resultado, o
                próximo passo é simples: avaliação VIP e plano inicial.
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <NeonButton href="#contato" icon={<ArrowRight className="h-4 w-4" />}>
                  Começar agora
                </NeonButton>
                <NeonButton href="#servicos" variant="secondary">
                  Comparar serviços
                </NeonButton>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-violet-300" />
                <div className="text-sm font-semibold text-zinc-50">
                  Garantia de clareza
                </div>
              </div>
              <div className="mt-3 text-sm leading-6 text-zinc-300">
                Você sempre vai saber o que fazer no treino, por que está fazendo
                e o que ajustar para evoluir de forma previsível.
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer
      id="contato"
      className="border-t border-white/10 bg-black/60 py-14"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-violet-400 text-black shadow-neon">
                <Dumbbell className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold text-zinc-50">
                  ELITE COACH
                </div>
                <div className="text-xs text-zinc-400">
                  Personal Trainer de elite • FL DARK
                </div>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-zinc-300">
              Um projeto de performance, estética e presença. Treine forte, viva
              melhor e construa um físico que te representa.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <GlassCard className="p-6">
                <div className="text-sm font-semibold text-zinc-50">
                  Contato rápido
                </div>
                <div className="mt-4 grid gap-3">
                  <a
                    href="tel:+5500000000000"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/7"
                  >
                    <Phone className="h-4 w-4 text-violet-300" />
                    +55 (00) 00000-0000
                  </a>
                  <a
                    href="mailto:contato@fldark.com"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/7"
                  >
                    <Mail className="h-4 w-4 text-violet-300" />
                    contato@fldark.com
                  </a>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200">
                    <MapPin className="h-4 w-4 text-violet-300" />
                    São Paulo • Atendimento VIP
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="text-sm font-semibold text-zinc-50">Social</div>
                <div className="mt-4 grid gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/7"
                  >
                    <span className="flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-violet-300" />
                      Instagram
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-400" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/7"
                  >
                    <span className="flex items-center gap-3">
                      <Youtube className="h-4 w-4 text-violet-300" />
                      YouTube
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-400" />
                  </a>
                  <Link
                    href="#servicos"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:border-white/20 hover:bg-white/7"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingBag className="h-4 w-4 text-violet-300" />
                      Planos e produtos
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-400" />
                  </Link>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} ELITE COACH. Todos os direitos reservados.</span>
          <span className="text-zinc-400">Feito para alta conversão em dark mode.</span>
        </div>
      </Container>
    </footer>
  );
}

export function EliteTrainerLanding() {
  return (
    <div className="min-h-dvh bg-black text-zinc-100">
      <Header />
      <main>
        <Hero />
        <Services />
        <Results />
        <BrandCatalog />
        <Bio />
      </main>
      <Footer />
    </div>
  );
}
