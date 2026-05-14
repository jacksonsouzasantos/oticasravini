/*
 * ÓTICAS RAVÍNI — Collection Detail Pages
 * Design: Luxury Editorial
 * Navy #0B1F4B | White #FFFFFF | Gold #C9A84C
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, ChevronDown } from "lucide-react";
import { useLocation } from "wouter";

const WHATSAPP_NUMBER = "5583996922628";
const WHATSAPP_MESSAGE =
  "Olá, vi o site da Óticas Ravíni e gostaria de saber mais sobre os óculos prontos em 50 minutos!";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Collection data with product images
const collections = {
  feminino: {
    title: "Armações Femininas",
    subtitle: "Elegância e sofisticação em cada detalhe",
    description:
      "Nossa coleção feminina reúne os melhores designs nacionais e importados. Desde armações clássicas até modelos contemporâneos, todas as peças são selecionadas para garantir conforto e estilo.",
    products: [
      {
        id: 1,
        name: "Cat Eye Vintage",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
      {
        id: 2,
        name: "Round Elegante",
        img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&q=80",
      },
      {
        id: 3,
        name: "Oversized Moderno",
        img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80",
      },
      {
        id: 4,
        name: "Geometric Bold",
        img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&q=80",
      },
      {
        id: 5,
        name: "Acetato Premium",
        img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      },
      {
        id: 6,
        name: "Metal Delicado",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
    ],
  },
  masculino: {
    title: "Armações Masculinas",
    subtitle: "Design moderno para o homem contemporâneo",
    description:
      "Óculos que combinam funcionalidade e estilo. Modelos robustos, elegantes e versáteis para qualquer ocasião. Todos com tecnologia de lentes de última geração.",
    products: [
      {
        id: 1,
        name: "Aviador Clássico",
        img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      },
      {
        id: 2,
        name: "Retangular Moderno",
        img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80",
      },
      {
        id: 3,
        name: "Wayfarer Bold",
        img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&q=80",
      },
      {
        id: 4,
        name: "Quadrado Sofisticado",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
      {
        id: 5,
        name: "Metal Minimalista",
        img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&q=80",
      },
      {
        id: 6,
        name: "Acetato Texturizado",
        img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      },
    ],
  },
  infantil: {
    title: "Armações Infantis",
    subtitle: "Conforto e durabilidade para os pequenos",
    description:
      "Óculos especialmente desenvolvidos para crianças. Materiais seguros, designs divertidos e resistentes. Porque a saúde visual das crianças é importante.",
    products: [
      {
        id: 1,
        name: "Colorido Divertido",
        img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&q=80",
      },
      {
        id: 2,
        name: "Azul Marinho",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
      {
        id: 3,
        name: "Rosa Pastel",
        img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80",
      },
      {
        id: 4,
        name: "Verde Floresta",
        img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&q=80",
      },
      {
        id: 5,
        name: "Roxo Mágico",
        img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      },
      {
        id: 6,
        name: "Amarelo Alegre",
        img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&q=80",
      },
    ],
  },
  solar: {
    title: "Óculos de Sol",
    subtitle: "Proteção UV com estilo inconfundível",
    description:
      "Proteção total contra os raios UV com designs que complementam qualquer look. Lentes polarizadas e armações premium para dias ensolarados.",
    products: [
      {
        id: 1,
        name: "Lente Espelhada Dourada",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
      {
        id: 2,
        name: "Aviador Clássico",
        img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      },
      {
        id: 3,
        name: "Oversized Protetor",
        img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80",
      },
      {
        id: 4,
        name: "Lente Fumê Gradiente",
        img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&q=80",
      },
      {
        id: 5,
        name: "Retro Vintage",
        img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&q=80",
      },
      {
        id: 6,
        name: "Lente Azul Polarizada",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      },
    ],
  },
};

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

function GoldDivider() {
  return (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent my-1" />
  );
}

export default function CollectionDetail({
  category,
}: {
  category: keyof typeof collections;
}) {
  const [, setLocation] = useLocation();
  const collection = collections[category];

  if (!collection) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Coleção não encontrada</p>
          <button
            onClick={() => setLocation("/")}
            className="text-[#C9A84C] hover:text-[#b8963e] font-semibold"
          >
            Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B1F4B]/95 backdrop-blur-md shadow-lg">
        <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-white hover:text-[#C9A84C] transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Voltar</span>
          </button>
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full border border-[#C9A84C] flex items-center justify-center">
              <span className="text-[#C9A84C] text-xs font-bold">◎</span>
            </div>
            <span className="font-['Playfair_Display'] font-600 text-white text-sm">
              Óticas Ravíni
            </span>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold text-xs px-4 py-2 rounded transition-all"
          >
            <Phone size={13} />
            Consultar
          </a>
        </div>
      </header>

      {/* Hero section */}
      <section className="pt-24 pb-12 md:pb-16 bg-[#0B1F4B]">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="text-center">
              <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
                Coleção Completa
              </span>
              <h1
                className="font-['Playfair_Display'] font-700 text-white mb-3"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                {collection.title}
              </h1>
              <p className="text-white/70 text-lg max-w-2xl mx-auto mb-4">
                {collection.subtitle}
              </p>
              <GoldDivider />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Description */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gray-600 text-base leading-relaxed text-center"
          >
            {collection.description}
          </motion.p>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-16 md:py-24 bg-[#F8F7F4]">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {collection.products.map((product, i) => (
                <motion.a
                  key={product.id}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={fadeUp}
                  custom={i}
                  className="group relative overflow-hidden rounded-xl block"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                    <div>
                      <h3 className="text-white font-['Playfair_Display'] font-600 text-lg leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-[#C9A84C] text-sm font-medium mt-2">
                        Consulte disponibilidade
                      </p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-[#0B1F4B]">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2
              className="font-['Playfair_Display'] font-700 text-white mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              Pronto para escolher seus óculos?
            </h2>
            <p className="text-white/70 text-base mb-8 max-w-2xl mx-auto">
              Fale com nossos consultores e encontre a armação perfeita para você.
              Seus óculos prontos em até 50 minutos!
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C9A84C] hover:bg-[#b8963e] text-[#0B1F4B] font-semibold px-8 py-4 rounded transition-all duration-200 active:scale-95"
            >
              <Phone size={16} />
              Agendar Consulta
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060F24] py-8">
        <GoldDivider />
        <div className="container mt-6 text-center text-white/30 text-xs">
          <p>© {new Date().getFullYear()} Óticas Ravíni. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
