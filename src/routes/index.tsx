import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  Eye, Brain, Flame, Target, TrendingUp, Repeat, Scissors, Heart,
  Coins, Network, Bot, Zap, CheckCircle2, XCircle, Sparkles, Play,
  Clock, Smartphone, Lock, BookOpen, Rocket,
} from "lucide-react";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { CTAButton } from "@/components/CTAButton";
import ebookMockup from "@/assets/ebook-mockup.png";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "O Código TikTok Dark — Manual de Atenção e Viralização" },
      {
        name: "description",
        content:
          "Aprenda a psicologia da atenção, retenção e viralização no TikTok. Construa contas dark sem mostrar o rosto e transforme atenção em ativo digital.",
      },
      { property: "og:title", content: "O Código TikTok Dark" },
      {
        property: "og:description",
        content:
          "O manual para entender atenção, viralização e crescimento sem mostrar o rosto.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Hero />
      <Problems />
      <Learn />
      <Differential />
      <Benefits />
      <SocialProof />
      <Offer />
      <FAQSection />
      <FinalSection />
      <Footer />
    </main>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-32">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />

      <div className="container mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up text-center lg:text-left">

            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              A Atenção Virou <span className="text-gradient">Moeda</span>.
              <br />
              Você vai apenas assistir outros crescerem?
            </h1>

            <p className="mt-6 text-base text-muted-foreground sm:text-lg">
              Descubra como funcionam os mecanismos por trás dos vídeos virais,
              aprenda a criar <strong className="text-foreground">contas dark sem mostrar o rosto</strong> e
              entenda como transformar atenção em um ativo digital.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <CTAButton size="xl">Quero acessar o ebook agora</CTAButton>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" /> Pagamento seguro · Acesso imediato
              </div>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-primary opacity-30 blur-3xl" />
            <img
              src={ebookMockup}
              alt="Mockup do ebook O Código TikTok Dark"
              width={1024}
              height={1024}
              className="animate-float w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROBLEMS ---------------- */
const PROBLEMS = [
  "Posta vídeos e ninguém assiste.",
  "Não entende como o algoritmo funciona.",
  "Tem dificuldade para encontrar conteúdos com potencial viral.",
  "Não consegue prender a atenção das pessoas.",
  "Não sabe como transformar visualizações em monetização.",
  "Acredita que viralização depende apenas de sorte.",
];

function Problems() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
            Você se identifica?
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            O problema não é falta de <span className="text-gradient">esforço</span>.
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            É falta de entendimento sobre comportamento humano, atenção e retenção.
            Sem isso, qualquer estratégia vira tentativa no escuro.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div
              key={p}
              className="group flex items-start gap-3 rounded-2xl border border-border bg-gradient-card p-5 transition-all hover:border-destructive/40 hover:shadow-card"
            >
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
              <p className="text-sm text-foreground/90">{p}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-neon/30 bg-gradient-card p-6 text-center shadow-glow-soft">
          <p className="text-sm text-muted-foreground sm:text-base">
            <span className="font-semibold text-foreground">Quer ver na prática?</span> Veja como aplico
            esses conceitos diariamente em uma conta real:
          </p>
          <a
            href="https://www.tiktok.com/@fvsbbb?_r=1&_t=ZS-96deD4Rp9fU"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold transition-all hover:border-neon hover:text-neon"
          >
            <Play className="h-4 w-4" /> @fvsbbb no TikTok
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- LEARN ---------------- */
const LEARN = [
  { icon: Brain, title: "Como o algoritmo realmente funciona", desc: "Por trás das curtidas: o que o TikTok mede e prioriza." },
  { icon: Eye, title: "Identificar vídeos com potencial viral", desc: "Antes da maioria perceber a tendência." },
  { icon: Target, title: "A técnica da Caça de Retenção", desc: "O método central para vídeos difíceis de largar." },
  { icon: Zap, title: "Hooks que impedem o scroll", desc: "Os primeiros segundos que decidem tudo." },
  { icon: Clock, title: "Aumentar o watch time", desc: "A métrica que destrava o alcance." },
  { icon: Repeat, title: "Gerar replay", desc: "Faça o espectador assistir mais de uma vez." },
  { icon: Scissors, title: "Edição estratégica", desc: "Cortes, ritmo e camadas que prendem." },
  { icon: Heart, title: "Emoções que viralizam", desc: "Como gerar compartilhamentos em escala." },
  { icon: TrendingUp, title: "Transformar audiência em ativo", desc: "Atenção é o novo capital digital." },
  { icon: Coins, title: "Monetizar páginas dark", desc: "Como faturar sem mostrar o rosto." },
  { icon: Network, title: "Construir um ecossistema digital", desc: "Múltiplos ativos trabalhando juntos." },
  { icon: Bot, title: "Usar IA para acelerar a produção", desc: "Ferramentas que reduzem horas a minutos." },
];

function Learn() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
      <div className="container mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
            O que você vai aprender
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Um mapa completo do <span className="text-gradient">jogo da atenção</span>.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LEARN.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-card p-6 transition-all hover:-translate-y-1 hover:border-neon/50 hover:shadow-glow-soft"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary shadow-glow-soft">
                <Icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon/10 opacity-0 blur-3xl transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- DIFFERENTIAL ---------------- */
const DIFFERENTIALS = [
  "Psicologia da atenção",
  "Comportamento humano",
  "Retenção",
  "Viralização",
  "Construção de sistemas",
  "Crescimento sustentável",
  "Monetização estratégica",
  "Escala através de múltiplos ativos digitais",
];

function Differential() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-5xl px-5">
        <div className="overflow-hidden rounded-3xl border border-border bg-gradient-card p-8 shadow-card sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
                Diferencial
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Este não é apenas mais um <span className="text-gradient">ebook sobre TikTok</span>.
              </h2>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                Aqui você não vai encontrar dicas genéricas. Você vai aprender os
                conceitos profundos que governam a atenção humana e que sustentam
                qualquer estratégia de viralização — em qualquer plataforma de vídeo curto.
              </p>
            </div>
            <ul className="grid gap-3">
              {DIFFERENTIALS.map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface/70 px-4 py-3 text-sm font-medium"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-neon" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- BENEFITS ---------------- */
const BENEFITS = [
  { icon: Eye, t: "Aprenda sem aparecer", d: "Método 100% compatível com contas dark." },
  { icon: Rocket, t: "Acessível para iniciantes", d: "Do zero ao primeiro vídeo viral." },
  { icon: BookOpen, t: "Organizado em capítulos", d: "Sequência didática e progressiva." },
  { icon: Smartphone, t: "TikTok, Reels, Kwai e Shorts", d: "Estratégias multi-plataforma." },
  { icon: Brain, t: "Baseado em comportamento humano", d: "Princípios atemporais, não trends." },
  { icon: Target, t: "Visão estratégica", d: "Entenda o porquê, não só o como." },
];

function Benefits() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
            Benefícios
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            O que muda na sua forma de criar.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="flex gap-4 rounded-2xl border border-border bg-gradient-card p-5 transition-all hover:border-neon/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neon/30 bg-neon/10">
                <Icon className="h-5 w-5 text-neon" />
              </div>
              <div>
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- SOCIAL PROOF ---------------- */
const STATS = [
  { v: "Milhões", l: "de visualizações acumuladas" },
  { v: "Páginas Dark", l: "construídas sem mostrar o rosto" },
  { v: "Conceitos", l: "aplicados em casos reais" },
];

function SocialProof() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
            Prova social
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Resultados que vêm da <span className="text-gradient">aplicação prática</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Os perfis e estudos de caso apresentados no ebook mostram, na prática,
            os princípios em ação — atenção, retenção e crescimento através de páginas dark.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.l}
              className="rounded-2xl border border-border bg-gradient-card p-8 text-center shadow-card"
            >
              <div className="text-gradient text-4xl font-bold sm:text-5xl">{s.v}</div>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.tiktok.com/@fvsbbb?_r=1&_t=ZS-96deD4Rp9fU"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-all hover:border-neon hover:text-neon"
          >
            <Play className="h-4 w-4" /> Veja uma das contas em ação · @fvsbbb
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- OFFER ---------------- */
function Offer() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-4xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-neon/40 bg-gradient-card p-8 shadow-glow sm:p-12">
          <div className="absolute inset-0 -z-10 bg-gradient-primary opacity-10" />
          <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-neon/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-neon-2/20 blur-3xl" />

          <div className="text-center">
            <span className="inline-block rounded-full bg-gradient-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              Oferta de lançamento
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Acesse <span className="text-gradient">O Código TikTok Dark</span>
              <br className="hidden sm:block" /> agora mesmo.
            </h2>

            <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-left sm:grid-cols-2">
              {[
                "Acesso imediato após a compra",
                "Ebook completo em PDF digital",
                "Leitura no celular ou computador",
                "Conteúdo atualizado",
              ].map((i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-neon" />
                  {i}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col items-center gap-3">
              <CTAButton size="xl">Quero começar agora</CTAButton>
              <p className="text-xs text-muted-foreground">
                <Lock className="mr-1 inline h-3 w-3" />
                Compra processada com segurança pela Hotmart
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  { q: "Preciso aparecer nos vídeos?", a: "Não. O ebook é totalmente focado em estratégias para contas dark — sem mostrar o rosto, sem aparecer em câmera." },
  { q: "Serve para iniciantes?", a: "Sim. O conteúdo é organizado em capítulos progressivos, partindo dos conceitos fundamentais até as estratégias avançadas." },
  { q: "Funciona apenas para TikTok?", a: "Não. Os princípios de atenção, retenção e viralização ensinados se aplicam também a Reels, Kwai e Shorts." },
  { q: "Como recebo o ebook?", a: "Acesso 100% digital e imediato. Após a compra, você recebe o ebook por e-mail e pode ler no celular ou computador." },
  { q: "Preciso ter experiência prévia?", a: "Não é necessário. O material explica desde o funcionamento do algoritmo até as técnicas práticas de edição e construção de audiência." },
  { q: "Quanto tempo leva para aplicar?", a: "Você pode começar a aplicar os conceitos no mesmo dia em que ler. A consistência é o que constrói os resultados." },
  { q: "Posso usar as estratégias em outras plataformas?", a: "Sim. Tudo que envolve comportamento humano, atenção e retenção é transferível para qualquer plataforma de vídeo curto." },
];

function FAQSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-3xl px-5">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Tire suas dúvidas</h2>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {FAQ.map((item, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-gradient-card px-5 [&[data-state=open]]:border-neon/40"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------------- FINAL ---------------- */
function FinalSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-neon/5 to-transparent" />
      <div className="container mx-auto max-w-4xl px-5 text-center">
        <Flame className="mx-auto h-10 w-10 text-neon" />
        <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Enquanto milhões apenas <span className="text-muted-foreground">consomem conteúdo</span>,
          alguns aprendem a <span className="text-gradient">construir atenção</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-muted-foreground sm:text-lg">
          O ebook mostra como desenvolver uma visão estratégica sobre viralização,
          retenção e construção de audiência. O objetivo não é depender da sorte,
          mas entender os padrões que fazem conteúdos prenderem atenção e gerarem crescimento.
        </p>
        <div className="mt-10 flex justify-center">
          <CTAButton size="xl">Quero acessar o Código TikTok Dark</CTAButton>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border py-10 text-center">
      <div className="container mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold">O Código TikTok Dark</p>
        <p className="mt-2 text-xs text-muted-foreground">
          © {new Date().getFullYear()} — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
