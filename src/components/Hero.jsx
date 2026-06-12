import { ArrowRight, ImageIcon, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const { hero } = siteContent;
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-emerald-50 pt-32"
    >
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-amber-200/50 blur-3xl" />
      <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-sm font-semibold text-amber-700 shadow-sm">
            <Sparkles size={16} />
            {hero.badge}
          </div>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3 font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-amber-500 hover:text-slate-900"
            >
              {hero.primaryButton}
              <ArrowRight size={18} />
            </a>

            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-800 shadow-sm transition hover:border-amber-400 hover:text-amber-700"
            >
              {hero.secondaryButton}
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4">
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur"
              >
                <p className="text-2xl font-black text-slate-950">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-slate-900/15">
            <div className="relative h-[460px] overflow-hidden rounded-[1.5rem] bg-slate-100">
              {!imageError ? (
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  className="h-full w-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-100 via-white to-emerald-100 text-slate-700">
                  <ImageIcon size={48} />
                  <p className="mt-4 text-sm font-bold">
                    Imagen institucional pendiente
                  </p>
                  <p className="mt-1 max-w-xs text-center text-sm text-slate-500">
                    Guarda una foto en public/images/hero/hero-casa-bambino.jpg
                  </p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
                      Casa del Bambino
                    </p>

                    <p className="mt-2 text-lg font-black leading-snug text-slate-950 md:text-xl">
                      {hero.quote}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl bg-amber-400 px-5 py-4 text-slate-950 shadow-md">
                    <p className="text-sm font-semibold">Aprendizaje con</p>
                    <p className="mt-1 text-xl font-black">propósito</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-5 top-8 hidden rounded-3xl bg-white px-5 py-4 shadow-xl shadow-slate-900/10 md:block">
            <p className="text-sm font-semibold text-slate-500">
              Ambiente preparado
            </p>
            <p className="mt-1 text-2xl font-black text-slate-950">
              Montessori
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}