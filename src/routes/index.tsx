import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState, useCallback } from "react";
import { X, Star, ExternalLink, Play, FileDown } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import hero from "@/assets/hero-house.jpg";
import wGourmet from "@/assets/work-gourmet.jpg";
import wKitchen from "@/assets/work-kitchen.jpg";
import wConstruction from "@/assets/work-construction.jpg";
import wReform from "@/assets/work-reform.jpg";
import wSobrado from "@/assets/work-sobrado.jpg";
import wCommercial from "@/assets/work-commercial.jpg";
import {
  Home,
  Hammer,
  ChefHat,
  Building2,
  Building,
  Maximize2,
  Sparkles,
  HardHat,
  Phone,
  MapPin,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
} from "lucide-react";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
});

const services = [
  { icon: Home, title: "Construção de Casas", desc: "Projetos residenciais do alicerce ao acabamento." },
  { icon: Hammer, title: "Reformas Residenciais", desc: "Renovamos sua casa com qualidade e bom gosto." },
  { icon: Building, title: "Reformas Comerciais", desc: "Lojas, escritórios e espaços comerciais." },
  { icon: ChefHat, title: "Cozinhas & Áreas Gourmet", desc: "Ambientes funcionais para reunir a família." },
  { icon: Building2, title: "Sobrados e Prédios", desc: "Obras verticais e edificações em altura." },
  { icon: Maximize2, title: "Ampliações", desc: "Aumente sua área construída com segurança." },
  { icon: Sparkles, title: "Acabamentos", desc: "Detalhes finos que valorizam o imóvel." },
  { icon: HardHat, title: "Obras em Geral", desc: "Soluções completas para sua construção." },
];

const processSteps = [
  {
    step: "01",
    title: "Escuta e visita técnica",
    desc: "Entendemos o objetivo, medimos o espaço e avaliamos as condições da obra.",
  },
  {
    step: "02",
    title: "Escopo e orçamento",
    desc: "Organizamos etapas, materiais, prazos e investimento de forma clara.",
  },
  {
    step: "03",
    title: "Execução acompanhada",
    desc: "Equipe alinhada, acompanhamento das fases e comunicação constante.",
  },
  {
    step: "04",
    title: "Entrega e acabamento",
    desc: "Revisão final dos detalhes para entregar o ambiente pronto para uso.",
  },
];

const serviceCities = [
  { name: "Forquilhinha", desc: "Base da construtora e atendimento completo para obras residenciais e comerciais." },
  { name: "Criciúma", desc: "Construção, reformas, ampliações e acabamentos para casas e empresas." },
  { name: "Nova Veneza", desc: "Projetos residenciais, áreas gourmet e reformas com planejamento." },
  { name: "Maracajá", desc: "Atendimento regional para construção e modernização de imóveis." },
  { name: "Araranguá", desc: "Soluções para obras novas, reformas e melhorias de ambientes." },
  { name: "Içara", desc: "Equipe disponível para projetos residenciais e comerciais na região." },
  { name: "Cocal do Sul", desc: "Construção e reforma com acompanhamento próximo do início à entrega." },
];

const faqs = [
  {
    question: "A construtora atende quais cidades?",
    answer:
      "Atendemos Forquilhinha, Criciúma, Nova Veneza, Maracajá, Araranguá, Içara, Cocal do Sul e outras cidades do sul de Santa Catarina.",
  },
  {
    question: "Como solicitar um orçamento?",
    answer:
      "Você pode chamar no WhatsApp +55 47 9709-0562 ou enviar e-mail para contato@dallcandido.com.br informando o tipo de obra, a cidade e o prazo desejado.",
  },
  {
    question: "Quais tipos de obra a Dall' Candido realiza?",
    answer:
      "Realizamos construção de casas e sobrados, reformas residenciais e comerciais, cozinhas, áreas gourmet, ampliações, acabamentos e obras em geral.",
  },
  {
    question: "A obra tem planejamento de escopo e prazo?",
    answer:
      "Sim. Cada projeto é planejado com escopo, etapas e prazos alinhados antes do início, com acompanhamento durante a execução.",
  },
  {
    question: "O atendimento inclui acompanhamento da obra?",
    answer:
      "Sim. A equipe acompanha as fases da obra e mantém comunicação com o cliente do planejamento à entrega.",
  },
];

const gallery = [
  { src: wSobrado, label: "Sobrado Residencial" },
  { src: wGourmet, label: "Área Gourmet" },
  { src: wKitchen, label: "Cozinha Planejada" },
  { src: wConstruction, label: "Obra em Andamento" },
  { src: wReform, label: "Reforma Residencial" },
  { src: wCommercial, label: "Obra Comercial" },
];

const googleReviews = [
  {
    author: "Ana Paula S.",
    rating: 5,
    text: "Excelente trabalho! A equipe da Dall' Candido reformou nossa cozinha e área gourmet com muito capricho. Prazo cumprido e qualidade impecável. Super recomendo!",
    date: "há 2 meses",
  },
  {
    author: "Carlos Eduardo M.",
    rating: 5,
    text: "Construímos nossa casa com a Dall' Candido e ficamos muito satisfeitos. Profissionais sérios, materiais de qualidade e sempre disponíveis para tirar dúvidas. Nota 10!",
    date: "há 4 meses",
  },
  {
    author: "Fernanda T.",
    rating: 5,
    text: "Fizeram a reforma completa do nosso apartamento. Trabalho limpo, equipe educada e entregaram antes do prazo. Resultado ficou lindo. Recomendo demais!",
    date: "há 5 meses",
  },
  {
    author: "Roberto L.",
    rating: 5,
    text: "Contratei para ampliação e construção de sobrado. Do projeto à entrega, tudo perfeito. Comunicação ótima, sem surpresas no orçamento. Empresa de confiança!",
    date: "há 7 meses",
  },
  {
    author: "Márcia P.",
    rating: 5,
    text: "Área gourmet dos sonhos! A Dall' Candido transformou nosso espaço externo. Projeto criativo, execução impecável e atendimento personalizado durante toda a obra.",
    date: "há 8 meses",
  },
  {
    author: "João V. C.",
    rating: 5,
    text: "Reforma residencial completa realizada com muito profissionalismo. Equipe dedicada, preço justo e entregaram dentro do prazo combinado. Ótima empresa!",
    date: "há 10 meses",
  },
];

const GALLERY_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxOPzajL9ele6SJt701JK1dymIBYy1F-rs7KvyY-l28xzvrb7CdXiw7omiOBNVhaQ_5/exec";

type DriveItem = {
  id: string;
  name: string;
  type: string;
  mime_type: string;
  thumbnail_url: string;
  embed_url: string;
  download_url: string;
  view_url: string;
  size_bytes: number;
  folder_name: string;
};

type GalleryResponse = {
  meta: {
    folder_id: string;
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  items: DriveItem[];
};

async function fetchGalleryPage(page: number): Promise<GalleryResponse> {
  const url = new URL(GALLERY_ENDPOINT);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", "100");
  const res = await fetch(url.toString(), { redirect: "follow" });
  if (!res.ok) throw new Error(`Falha ao carregar galeria: ${res.status}`);
  return res.json();
}

async function fetchGallery(): Promise<DriveItem[]> {
  try {
    const first = await fetchGalleryPage(1);
    let allItems = (first.items || []).filter((i: DriveItem) => i.type === "image" || i.type === "video");

    const totalPages = first.meta?.pages || 1;
    for (let p = 2; p <= totalPages; p++) {
      const next = await fetchGalleryPage(p);
      allItems = allItems.concat((next.items || []).filter((i: DriveItem) => i.type === "image" || i.type === "video"));
    }

    console.log(`Galeria do Google Drive carregada: ${allItems.length} itens`);
    return allItems;
  } catch (error) {
    console.error("Erro na requisição da galeria do Google Drive:", error);
    throw error;
  }
}

function prettyLabel(name: string) {
  const base = name.replace(/\.[^.]+$/, "");
  if (/whatsapp/i.test(base)) return "Obra Realizada";
  return base.replace(/[-_]+/g, " ");
}

const whatsappNumber = "554797090562";
const whatsappMsg = encodeURIComponent("Olá! Gostaria de solicitar um orçamento.");
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMsg}`;
const googleReviewUrl = "https://g.page/r/CfSvBcbJbG_nEAI/review";
const googleMapsUrl = "https://maps.app.goo.gl/7k9xgkfxqfzZFMMK8";

function Index() {
  const { data: driveImages, status: galleryStatus } = useQuery({
    queryKey: ["gallery"],
    queryFn: fetchGallery,
    staleTime: 1000 * 60 * 10,
  });

  const galleryItems =
    driveImages && driveImages.length > 0
      ? driveImages.map((item, index) => {
          const label = prettyLabel(item.name);
          return {
            id: item.id,
            type: item.type,
            src: item.type === "video" ? item.embed_url : `https://lh3.googleusercontent.com/d/${item.id}=w1600`,
            thumb: item.thumbnail_url || `https://lh3.googleusercontent.com/d/${item.id}=w600`,
            label: label === "Obra Realizada" ? `Obra realizada ${index + 1}` : label,
          };
        })
      : gallery.map((g) => ({
          ...g,
          type: "image",
          thumb: g.src,
        }));

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, closeLightbox]);

  useEffect(() => {
    if (!isGridOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isGridOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* NAV */}
      <header className={`fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-border transition-all duration-300 ${isScrolled ? "py-2" : "py-4 md:py-5"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/logo-square.png"
              alt="Dall' Candido Construtora"
              width={480}
              height={347}
              decoding="async"
              className={`w-auto transition-all duration-300 ${isScrolled ? "h-10 md:h-12" : "h-16 md:h-20"}`}
            />
          </a>
          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm">
            <a href="#servicos" className="text-muted-foreground hover:text-primary transition">Serviços</a>
            <a href="#obras" className="text-muted-foreground hover:text-primary transition">Obras</a>
            <a href="#regiao" className="text-muted-foreground hover:text-primary transition">Região</a>
            <a href="#avaliacoes" className="text-muted-foreground hover:text-primary transition">Avaliações</a>
            <a href="#sobre" className="text-muted-foreground hover:text-primary transition">Sobre</a>
            <a href="#faq" className="text-muted-foreground hover:text-primary transition">FAQ</a>
            <a href="#contato" className="text-muted-foreground hover:text-primary transition">Contato</a>
          </nav>
          <a
            href="#contato"
            className="text-sm font-medium px-5 py-2.5 rounded-md text-primary-foreground transition hover:opacity-90"
            style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
          >
            Orçamento
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-screen flex items-center pt-28 md:pt-36 overflow-hidden">
        <img
          src={hero}
          alt="Casa moderna construída pela Dall' Candido Construtora em Forquilhinha SC"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Forquilhinha e região — SC
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] mb-6">
              Construtora em{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-red)" }}>
                Forquilhinha
              </span>{" "}
              para casas, reformas e áreas gourmet
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Construímos o lugar onde sua história acontece. Especialistas em construção de casas, reformas
              residenciais e comerciais, cozinhas, áreas gourmet, sobrados, prédios, ampliações e acabamentos em
              Forquilhinha, Criciúma e região. Qualidade, responsabilidade e prazo cumprido.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-md font-semibold text-primary-foreground transition hover:scale-[1.02]"
                style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
              >
                Solicitar Orçamento
              </a>
              <a
                href="#obras"
                className="px-7 py-3.5 rounded-md font-semibold border border-border bg-card/50 hover:bg-card transition"
              >
                Ver Obras
              </a>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/60 max-w-md">
              <Stat n="+10" l="Anos de obra" />
              <Stat n="100%" l="Prazo cumprido" />
              <Stat n="A→Z" l="Obra completa" />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="border-y border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-10 grid sm:grid-cols-3 gap-6">
          <Trust icon={ShieldCheck} t="Responsabilidade" d="Compromisso do início ao fim da obra." />
          <Trust icon={Clock} t="Prazo Cumprido" d="Cronograma respeitado, sem surpresas." />
          <Trust icon={Award} t="Qualidade" d="Acabamento e materiais de primeira." />
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Serviços</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Construção e reforma em Forquilhinha e Criciúma</h2>
            <p className="text-muted-foreground text-lg">
              Da fundação ao último detalhe, entregamos cada etapa da obra com técnica, cuidado e acompanhamento próximo.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div
                key={s.title}
                className="group p-6 rounded-xl bg-card border border-border hover:border-primary/60 transition-all hover:-translate-y-1"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-primary-foreground"
                  style={{ background: "var(--gradient-red)" }}
                >
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo" className="py-24 px-6 border-t border-border/60">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Como trabalhamos</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Planejamento claro do orçamento à entrega</h2>
            <p className="text-muted-foreground text-lg">
              Um processo objetivo para reduzir imprevistos, organizar a obra e manter você informado em cada fase.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item) => (
              <div key={item.step} className="p-6 rounded-xl bg-card border border-border" style={{ boxShadow: "var(--shadow-card)" }}>
                <p className="text-primary text-sm font-bold tracking-widest mb-4">{item.step}</p>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBRAS / GALERIA */}
      <section id="obras" data-gallery-status={galleryStatus} className="py-24 px-6 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Portfólio</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Obras realizadas em Forquilhinha e região</h2>
            <p className="text-muted-foreground text-lg">
              Cada projeto é uma entrega: planejamento, execução e o orgulho de ver casas, reformas e ambientes prontos.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.slice(0, 9).map((g, i) => (
              <button
                type="button"
                key={`${g.label}-${i}`}
                onClick={() => setLightboxIndex(i)}
                aria-label={`Abrir ${g.label}`}
                className="group relative overflow-hidden rounded-xl border border-border aspect-[4/3] text-left"
              >
                <img
                  src={g.thumb || g.src}
                  alt={`${g.label} — Dall' Candido Construtora Forquilhinha SC`}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90" />
                
                {g.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-14 h-14 rounded-full bg-primary/95 text-primary-foreground flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs text-primary font-semibold tracking-widest uppercase mb-1">
                    {g.type === "video" ? "Vídeo" : "Projeto"}
                  </p>
                  <h3 className="text-xl font-semibold">{g.label}</h3>
                </div>
              </button>
            ))}
          </div>
          {galleryItems.length > 9 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setIsGridOpen(true)}
                className="px-7 py-3.5 rounded-md font-semibold text-primary-foreground transition hover:scale-[1.02]"
                style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
              >
                Ver todas as {galleryItems.length} obras
              </button>
            </div>
          )}
        </div>
      </section>

      {/* REGIÃO ATENDIDA */}
      <section id="regiao" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-12 items-start">
            <div>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Região atendida</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Áreas atendidas no sul de Santa Catarina</h2>
              <p className="text-muted-foreground text-lg mb-6">
                A Dall' Candido Construtora está em Forquilhinha e atende obras residenciais e comerciais em
                Criciúma e nas cidades vizinhas, com visita técnica, planejamento e acompanhamento da execução.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md font-semibold text-primary-foreground transition hover:scale-[1.02]"
                style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
              >
                Consultar disponibilidade na sua cidade
              </a>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {serviceCities.map((city) => (
                <article key={city.name} className="p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <h3 className="font-semibold">{city.name}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{city.desc}</p>
                </article>
              ))}
              <article className="p-5 rounded-xl border border-primary/40 bg-primary/10">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <h3 className="font-semibold">Outras cidades da região</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Fale com a equipe para confirmar atendimento em outros municípios do sul catarinense.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES GOOGLE */}
      <section id="avaliacoes" className="py-24 px-6 bg-card/30 border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Avaliações</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">O que nossos clientes dizem</h2>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-lg font-bold">5,0</span>
                <span className="text-muted-foreground text-sm">no Google</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-medium border border-border bg-card hover:bg-secondary transition text-sm"
              >
                <GoogleIcon className="w-5 h-5" />
                Ver no Google Maps
                <ExternalLink className="w-4 h-4 opacity-60" />
              </a>
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-semibold text-primary-foreground transition hover:scale-[1.02] text-sm"
                style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
              >
                <GoogleIcon className="w-4 h-4" />
                Deixar avaliação no Google
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {googleReviews.map((review, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-all"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{review.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0"
                    style={{ background: "var(--gradient-red)" }}
                  >
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{review.author}</p>
                    <p className="text-xs text-muted-foreground">Cliente verificado no Google</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold border border-primary/40 text-primary hover:bg-primary/10 transition text-sm"
            >
              <GoogleIcon className="w-4 h-4" />
              Avalie-nos no Google e ajude outros clientes
              <ExternalLink className="w-4 h-4 opacity-60" />
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src={wConstruction}
              alt="Equipe Dall' Candido Construtora em obra em Forquilhinha SC"
              loading="lazy"
              width={1200}
              height={900}
              className="rounded-2xl border border-border"
            />
            <div
              className="absolute -bottom-6 -right-6 hidden md:block p-6 rounded-2xl bg-card border border-primary/40 max-w-xs"
              style={{ boxShadow: "var(--shadow-red)" }}
            >
              <p className="text-3xl font-bold text-primary">Forquilhinha</p>
              <p className="text-sm text-muted-foreground">e toda a região</p>
            </div>
          </div>
          <div>
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Sobre nós</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Construtora de confiança em Forquilhinha
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              A Dall' Candido Construtora oferece soluções completas para sua construção ou reforma. Trabalhamos
              com qualidade, responsabilidade e cumprimento de prazos — porque sabemos que sua obra é o seu sonho.
            </p>
            <ul className="space-y-3">
              {[
                "Atendimento personalizado em cada projeto",
                "Equipe própria e fornecedores parceiros",
                "Materiais de qualidade comprovada",
                "Acompanhamento técnico em todas as fases",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-medium border border-border bg-card hover:bg-secondary transition text-sm"
              >
                <MapPin className="w-4 h-4 text-primary" />
                Ver no Google Maps
              </a>
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-semibold text-primary-foreground transition hover:opacity-90 text-sm"
                style={{ background: "var(--gradient-red)" }}
              >
                <GoogleIcon className="w-4 h-4" />
                Avaliar no Google
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section id="faq" className="py-24 px-6 bg-card/30 border-y border-border">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">Perguntas frequentes</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Dúvidas comuns antes de começar uma obra</h2>
            <p className="text-muted-foreground text-lg">
              Respostas rápidas sobre atendimento, orçamento, planejamento e acompanhamento da construção ou reforma.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-xl border border-border bg-card p-6 open:border-primary/50 transition-colors"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="text-primary text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / CONTATO */}
      <section id="contato" className="py-24 px-6">
        <div
          className="max-w-6xl mx-auto rounded-3xl p-10 md:p-16 border border-primary/30 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, oklch(0.12 0.008 0), oklch(0.16 0.05 25))" }}
        >
          <div
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-30"
            style={{ background: "var(--gradient-red)" }}
          />
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Solicite seu <span className="text-primary">orçamento</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Conte-nos sobre seu projeto. Respondemos rápido e sem compromisso.
              </p>
              <address className="space-y-4 not-italic">
                <ContactRow icon={Phone} label="Telefone / WhatsApp" value="+55 47 9709-0562" href={whatsappUrl} />
                <ContactRow icon={Mail} label="E-mail" value="contato@dallcandido.com.br" href="mailto:contato@dallcandido.com.br" />
                <ContactRow icon={MapPin} label="Endereço" value="Rua dos Pandas, 264 — Cidade Alta, Forquilhinha/SC" href={googleMapsUrl} />
              </address>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="block p-6 rounded-2xl text-center text-primary-foreground font-semibold text-lg transition hover:scale-[1.02]"
                style={{ background: "var(--gradient-red)", boxShadow: "var(--shadow-red)" }}
              >
                Falar no WhatsApp agora
              </a>
              <a
                href="mailto:contato@dallcandido.com.br"
                className="block p-6 rounded-2xl text-center font-semibold text-lg border border-border bg-card hover:bg-secondary transition"
              >
                Enviar e-mail
              </a>
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 p-4 rounded-2xl text-center font-medium text-sm border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 transition"
              >
                <GoogleIcon className="w-4 h-4" />
                Deixar avaliação no Google
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Atendimento de segunda a sábado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo-square.png"
              alt="Dall' Candido Construtora"
              width={480}
              height={347}
              loading="lazy"
              decoding="async"
              className="h-16 md:h-20 w-auto"
            />
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a href={googleMapsUrl} target="_blank" rel="noreferrer" className="hover:text-primary transition flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Forquilhinha, SC
            </a>
            <span>·</span>
            <a href={googleReviewUrl} target="_blank" rel="noreferrer" className="hover:text-primary transition flex items-center gap-1">
              <GoogleIcon className="w-3.5 h-3.5" /> Avaliações Google
            </a>
            <span>·</span>
            <a href="/gerar" rel="nofollow" className="hover:text-primary transition flex items-center gap-1">
              <FileDown className="w-3.5 h-3.5" /> Gerar Orçamento
            </a>
          </div>
          <div className="text-center md:text-right text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Dall' Candido Construtora LTDA</p>
            <p className="mt-1">CNPJ 63.018.257/0001-90 · Forquilhinha, SC</p>
          </div>
        </div>
      </footer>

      {/* GRID MODAL FOR ALL WORKS */}
      {isGridOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
          <div className="bg-card border border-border rounded-2xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <span>Todas as Obras</span>
                  <span className="text-sm font-normal py-1 px-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary">
                    {galleryItems.length} itens
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Clique em qualquer item para abrir a visualização em tela cheia com slide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGridOpen(false)}
                className="w-10 h-10 rounded-full bg-secondary hover:bg-muted flex items-center justify-center text-foreground transition"
                aria-label="Fechar galeria"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid Content */}
            <div className="p-6 overflow-y-auto flex-1 custom-scrollbar">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {galleryItems.map((g, i) => (
                  <button
                    type="button"
                    key={`${g.label}-grid-${i}`}
                    onClick={() => {
                      setLightboxIndex(i);
                    }}
                    className="group relative overflow-hidden rounded-xl border border-border aspect-[4/3] text-left hover:border-primary/60 transition-all"
                  >
                    <img
                      src={g.thumb || g.src}
                      alt={g.label}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                    
                    {/* Play indicator for videos */}
                    {g.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg">
                          <Play className="w-4 h-4 fill-current translate-x-0.5" />
                        </div>
                      </div>
                    )}
                    
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-[10px] text-primary font-semibold tracking-wider uppercase mb-0.5">
                        {g.type === "video" ? "Vídeo" : "Projeto"}
                      </p>
                      <h4 className="text-sm font-semibold truncate text-white">{g.label}</h4>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxIndex !== null && galleryItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-6"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            className="absolute top-5 right-5 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div
            className="w-full max-w-5xl h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Swiper
              key={lightboxIndex}
              modules={[Navigation, Pagination, Keyboard]}
              navigation
              pagination={{ clickable: true }}
              keyboard={{ enabled: true }}
              initialSlide={lightboxIndex}
              className="w-full h-full lightbox-swiper"
            >
              {galleryItems.map((item, index) => (
                <SwiperSlide key={index} className="flex flex-col items-center justify-center p-4">
                  {item.type === "video" ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                      <iframe
                        src={item.src}
                        title={`${item.label} — vídeo da obra`}
                        className="w-full max-w-4xl aspect-video rounded-lg shadow-2xl border-0"
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                      />
                      <p className="text-white/80 text-sm">
                        {index + 1} / {galleryItems.length} — {item.label} (Vídeo)
                      </p>
                    </div>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                      <img
                        src={item.src}
                        alt={item.label}
                        className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
                      />
                      <p className="text-white/80 text-sm">
                        {index + 1} / {galleryItems.length} — {item.label}
                      </p>
                    </div>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="text-3xl font-bold text-primary">{n}</p>
      <p className="text-xs text-muted-foreground mt-1">{l}</p>
    </div>
  );
}

function Trust({ icon: Icon, t, d }: { icon: typeof ShieldCheck; t: string; d: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-lg flex items-center justify-center border border-primary/40 bg-primary/10 shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h3 className="font-semibold mb-1">{t}</h3>
        <p className="text-sm text-muted-foreground">{d}</p>
      </div>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-primary/10 border border-primary/30 shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block hover:opacity-80 transition">
      {content}
    </a>
  ) : (
    content
  );
}
