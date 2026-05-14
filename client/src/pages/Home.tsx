/*
 * ÓTICAS RAVÍNI — Home Page
 * Design: Luxury Editorial
 * Navy #0B1F4B | White #FFFFFF | Gold #C9A84C
 * Fonts: Playfair Display (headings) + DM Sans (body)
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import logo from "../../logo.png";
import {
  Clock,
  FlaskConical,
  Eye,
  Gift,
  Star,
  MapPin,
  Phone,
  Instagram,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = "5583996922628";
const WHATSAPP_MESSAGE =
  "Olá, vi o site da Óticas Ravíni e gostaria de saber mais sobre os óculos prontos em 50 minutos!";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const HERO_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663661045508/9ugLTph5dW2XdQHtLY2e35/hero-glasses-ZvMuk3jDQWsgXkJ9uzERgj.webp";
const LAB_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663661045508/9ugLTph5dW2XdQHtLY2e35/lab-interior-cPdKBprxKV9GG7yQoNShGn.webp";
const COLLECTION_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663661045508/9ugLTph5dW2XdQHtLY2e35/glasses-collection-4sq9Px96LWynvjcej64ETm.webp";
const STORE_IMAGE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663661045508/9ugLTph5dW2XdQHtLY2e35/store-front-ZZxLrxD8TdHzGpE6ewwAQK.webp";

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.08 },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent my-1" />
  );
}

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < Math.round(rating) ? "fill-[#C9A84C] text-[#C9A84C]" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Óculos", href: "#colecao" },
    { label: "Laboratório", href: "#laboratorio" },
    { label: "Localização", href: "#localizacao" },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    // Small delay to allow menu to close before scroll
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B1F4B]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
      <a href="#inicio" className="flex items-center gap-2 group">
  <img
    src={logo}
    alt="Logo"
    className="w-10 h-10 rounded-full object-cover border- 0"
  />

  <div className="flex flex-col leading-none">
    <span className="text-white font-bold text-sm">
      Óticas Ravini
    </span>

    <span className="text-[#C9A84C] text-[10px] tracking-[0.2em]">
      VISÃO PREMIUM
    </span>
  </div>
</a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-white/80 hover:text-[#C9A84C] text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer bg-none border-none p-0"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold text-sm px-5 py-2.5 rounded transition-all duration-200 active:scale-95"
        >
          <Phone size={14} />
          Falar com Consultor
        </a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" as const }}
            className="md:hidden bg-[#0B1F4B] border-t border-white/10 overflow-hidden"
          >
            <div className="container py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/80 hover:text-[#C9A84C] py-2 text-base font-medium border-b border-white/10 last:border-0 transition-colors text-left cursor-pointer bg-none border-none w-full p-0 pb-2"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-[#C9A84C] text-[#0B1F4B] font-semibold py-3 rounded"
              >
                <Phone size={14} />
                Falar com Consultor
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-[#0B1F4B] overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Óculos de luxo Óticas Ravíni"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F4B] via-[#0B1F4B]/80 to-[#0B1F4B]/40" />
      </div>

      {/* Decorative large "50" */}
      <div className="absolute right-4 md:right-16 top-1/2 -translate-y-1/2 select-none pointer-events-none">
        <span
          className="font-['Playfair_Display'] font-800 text-white/5 leading-none"
          style={{ fontSize: "clamp(8rem, 25vw, 22rem)" }}
        >
          50
        </span>
      </div>

      <div className="container relative z-10 pt-24 pb-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 bg-[#C9A84C]/20 border border-[#C9A84C]/40 text-[#C9A84C] text-xs font-semibold tracking-[0.15em] uppercase px-4 py-2 rounded-full mb-6">
              <Clock size={12} />
              Laboratório Digital Próprio
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-['Playfair_Display'] font-700 text-white leading-tight mb-4"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)" }}
          >
            Seus óculos prontos
            <br />
            <span className="text-[#C9A84C]">em até 50 minutos.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-white/70 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-lg"
          >
            Laboratório Digital Próprio em João Pessoa. Tecnologia de ponta,
            atendimento personalizado e agilidade que você não encontra em
            outro lugar.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold px-8 py-4 rounded transition-all duration-200 active:scale-95 text-base"
            >
              <Phone size={16} />
              Agendar Consulta
            </a>
            <button
              onClick={() => {
                const element = document.querySelector("#diferenciais");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#C9A84C] text-white hover:text-[#C9A84C] font-medium px-8 py-4 rounded transition-all duration-200 text-base cursor-pointer bg-none"
            >
              Conhecer Diferenciais
              <ChevronDown size={16} />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gold divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <GoldDivider />
      </div>
    </section>
  );
}

// ─── Diferenciais ─────────────────────────────────────────────────────────────
function Diferenciais() {
  const items = [
    {
      icon: <Eye size={28} className="text-[#C9A84C]" />,
      title: "Exame Facilitado",
      desc: "Consulta oftalmológica ágil e precisa com equipamentos modernos. Sem filas, sem burocracia.",
    },
    {
      icon: <FlaskConical size={28} className="text-[#C9A84C]" />,
      title: "Laboratório Próprio",
      desc: "Nosso laboratório digital garante óculos prontos em até 50 minutos com precisão máxima.",
    },
    {
      icon: <Clock size={28} className="text-[#C9A84C]" />,
      title: "Agilidade Incomparável",
      desc: "Do exame à entrega em uma única visita. Tecnologia CNC de última geração.",
    },
    {
      icon: <Gift size={28} className="text-[#C9A84C]" />,
      title: "Oferta de Maio",
      desc: "Solar de brinde na compra de óculos de grau selecionados. Aproveite enquanto durar!",
    },
  ];

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-white">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section header */}
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              Por que escolher a Ravíni
            </span>
            <h2
              className="font-['Playfair_Display'] font-700 text-[#0B1F4B] mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Nossos Diferenciais
            </h2>
            <GoldDivider />
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="group p-7 border border-gray-100 rounded-lg hover:border-[#C9A84C]/40 hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div className="w-14 h-14 rounded-full bg-[#0B1F4B]/5 flex items-center justify-center mb-5 group-hover:bg-[#0B1F4B]/10 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-['Playfair_Display'] font-600 text-[#0B1F4B] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Laboratório ──────────────────────────────────────────────────────────────
function Laboratorio() {
  return (
    <section id="laboratorio" className="bg-[#0B1F4B] py-20 md:py-28 overflow-hidden">
      <div className="container">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Text */}
          <motion.div variants={fadeUp}>
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">
              Tecnologia de Ponta
            </span>
            <h2
              className="font-['Playfair_Display'] font-700 text-white mb-6"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Laboratório Digital
              <br />
              <span className="text-[#C9A84C]">100% Próprio</span>
            </h2>
            <div className="gold-divider mb-6" />
            <p className="text-white/70 text-base leading-relaxed mb-6">
              Somos a única ótica do centro de João Pessoa com laboratório
              digital próprio. Isso significa que todo o processo — do corte
              das lentes ao acabamento final — é feito aqui, garantindo
              qualidade e velocidade sem igual.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Equipamentos CNC de última geração",
                "Lentes nacionais e importadas",
                "Controle de qualidade em cada etapa",
                "Óculos prontos em até 50 minutos",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold px-7 py-3.5 rounded transition-all duration-200 active:scale-95"
            >
              <Phone size={15} />
              Agendar Agora
            </a>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={fadeUp}
            custom={2}
            className="relative rounded-xl overflow-hidden shadow-2xl"
          >
            <img
              src={LAB_IMAGE}
              alt="Laboratório Digital Óticas Ravíni"
              className="w-full h-72 md:h-96 object-cover"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-4 left-4 bg-[#0B1F4B]/90 backdrop-blur-sm border border-[#C9A84C]/30 rounded-lg px-4 py-3">
              <div className="text-[#C9A84C] font-['Playfair_Display'] font-700 text-2xl leading-none">
                50 min
              </div>
              <div className="text-white/70 text-xs mt-0.5">Tempo médio de entrega</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Coleção / Galeria ────────────────────────────────────────────────────────
function Colecao() {
  const [, setLocation] = useLocation();

  const products = [
    {
      category: "Feminino",
      label: "Armações Femininas",
      desc: "Elegância e sofisticação em cada detalhe.",
      img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
      link: "/colecao/feminino",
    },
    {
      category: "Masculino",
      label: "Armações Masculinas",
      desc: "Design moderno para o homem contemporâneo.",
      img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
      link: "/colecao/masculino",
    },
    {
      category: "Infantil",
      label: "Armações Infantis",
      desc: "Conforto e durabilidade para os pequenos.",
      img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
      link: "/colecao/infantil",
    },
    {
      category: "Solar",
      label: "Óculos de Sol",
      desc: "Proteção UV com estilo inconfundível.",
      img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
      link: "/colecao/solar",
    },
    {
      category: "Coleção",
      label: "Coleção Completa",
      desc: "Mais de 500 modelos para você escolher.",
      img: COLLECTION_IMAGE,
      link: "/colecao/feminino",
    },
    {
      category: "Loja",
      label: "Nossa Loja",
      desc: "Venha nos visitar no centro de João Pessoa.",
      img: STORE_IMAGE,
      link: "#localizacao",
    },
  ];

  return (
    <section id="colecao" className="py-20 md:py-28 bg-[#F8F7F4]">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              Nossa Coleção
            </span>
            <h2
              className="font-['Playfair_Display'] font-700 text-[#0B1F4B] mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Armações para Todos os Estilos
            </h2>
            <GoldDivider />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <motion.button
                key={i}
                onClick={() => {
                  if (p.link?.startsWith("/")) {
                    setLocation(p.link);
                  } else if (p.link?.startsWith("#")) {
                    const element = document.querySelector(p.link);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                variants={fadeUp}
                custom={i}
                className="group relative overflow-hidden rounded-xl block w-full text-left cursor-pointer bg-none border-none p-0"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase block mb-1">
                    {p.category}
                  </span>
                  <h3 className="text-white font-['Playfair_Display'] font-600 text-lg leading-tight">
                    {p.label}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">{p.desc}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Depoimentos ──────────────────────────────────────────────────────────────
function Depoimentos() {
  const reviews = [
    {
      name: "Michael Marques",
      rating: 5,
      text: "Fui à Óticas Ravíni sem expectativas e saí completamente surpreso. Óculos prontos em menos de 1 hora, atendimento impecável e preço justo. Recomendo demais!",
      initials: "MM",
    },
    {
      name: "Gal Teotônio",
      rating: 5,
      text: "Melhor ótica de João Pessoa! O laboratório próprio faz toda a diferença. Fui atendida muito bem e meus óculos ficaram perfeitos. Já indiquei para toda a família.",
      initials: "GT",
    },
    {
      name: "Silmara Shirley",
      rating: 5,
      text: "Atendimento excelente, equipe muito profissional. Os óculos ficaram prontos rapidíssimo e a qualidade é incrível. Com certeza voltarei sempre!",
      initials: "SS",
    },
    {
      name: "Aline Cordeiro",
      rating: 4,
      text: "Adorei o atendimento e a variedade de armações. O processo foi muito rápido graças ao laboratório deles. Ótimo custo-benefício. Super recomendo!",
      initials: "AC",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              Avaliações Google
            </span>
            <h2
              className="font-['Playfair_Display'] font-700 text-[#0B1F4B] mb-2"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              O que nossos clientes dizem
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <StarRating rating={5} />
              <span className="text-[#0B1F4B] font-semibold text-lg">4.9</span>
              <span className="text-gray-400 text-sm">/ 5 no Google</span>
            </div>
            <GoldDivider />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="p-7 border border-gray-100 rounded-xl hover:border-[#C9A84C]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#0B1F4B] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#C9A84C] font-['Playfair_Display'] font-700 text-sm">
                      {r.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B1F4B] text-sm">{r.name}</p>
                    <StarRating rating={r.rating} />
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">"{r.text}"</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Localização ──────────────────────────────────────────────────────────────
function Localizacao() {
  return (
    <section id="localizacao" className="py-20 md:py-28 bg-[#0B1F4B]">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
              Venha nos visitar
            </span>
            <h2
              className="font-['Playfair_Display'] font-700 text-white mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}
            >
              Localização & Contato
            </h2>
            <GoldDivider />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Info */}
            <motion.div variants={fadeUp} className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Endereço</p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Av. Miguel Couto, 251 — Centro
                    <br />
                    João Pessoa — PB
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">WhatsApp</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A84C] hover:text-[#b8963e] text-sm transition-colors"
                  >
                    (83) 99692-2628
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Horário de Funcionamento</p>
                  <p className="text-white/70 text-sm">
                    Segunda a Sexta: 8h às 18h
                    <br />
                    Sábado: 8h às 13h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Instagram size={18} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Instagram</p>
                  <a
                    href="https://instagram.com/oticas_ravini"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A84C] hover:text-[#b8963e] text-sm transition-colors"
                  >
                    @oticas_ravini
                  </a>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold px-7 py-3.5 rounded transition-all duration-200 active:scale-95 mt-2"
              >
                <Phone size={15} />
                Falar pelo WhatsApp
              </a>
            </motion.div>

            {/* Map */}
            <motion.div
              variants={fadeUp}
              custom={2}
              className="rounded-xl overflow-hidden border border-white/10 shadow-2xl h-72 md:h-96"
            >
              <iframe
                title="Localização Óticas Ravíni"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.5!2d-34.8811!3d-7.1195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.+Miguel+Couto%2C+251+-+Centro%2C+Jo%C3%A3o+Pessoa+-+PB!5e0!3m2!1spt-BR!2sbr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#060F24] py-10">
      <GoldDivider />
      <div className="container mt-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full border border-[#C9A84C]/60 flex items-center justify-center">
              <Eye size={13} className="text-[#C9A84C]" />
            </div>
            <span className="font-['Playfair_Display'] font-600 text-white text-base">
              Óticas Ravíni
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a
              href="https://instagram.com/oticas_ravini"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors"
            >
              <Instagram size={14} />
              @oticas_ravini
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#C9A84C] transition-colors"
            >
              <Phone size={14} />
              (83) 99692-2628
            </a>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              Aberto até 18h
            </span>
          </div>

          {/* Copyright */}
          <p className="text-white/30 text-xs text-center">
            © {new Date().getFullYear()} Óticas Ravíni. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating WhatsApp Button ─────────────────────────────────────────────────
function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.4, ease: "easeOut" as const }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
      style={{ background: "#25D366" }}
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="white"
        className="w-7 h-7"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full animate-ping opacity-20 bg-[#25D366]" />
    </motion.a>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  useEffect(() => {
    // Handle hash-based navigation on page load
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <Laboratorio />
        <Colecao />
        <Depoimentos />
        <Localizacao />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
