import { Heart, Sparkles, Target, Eye, CheckCircle2 } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function About() {
  const { about } = siteContent;

  return (
    <section id="quienes-somos" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="font-semibold text-amber-600">{about.title}</p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              {about.subtitle}
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              {about.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
                >
                  <p className="text-xl font-black text-slate-950">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-amber-50 to-emerald-50 p-6 shadow-sm">
            <div className="rounded-[1.5rem] bg-white p-6 shadow-xl shadow-slate-900/5">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-400 text-slate-950">
                <Heart size={34} fill="currentColor" />
              </div>

              <h3 className="mt-6 text-2xl font-black text-slate-950">
                Educación con sentido humano
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Este
                espacio puede usarse para contar el propósito social de la
                fundación, su historia y el impacto que busca generar en los
                niños y sus familias.
              </p>

              <div className="mt-6 rounded-3xl bg-slate-900 p-5 text-white">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-amber-400" />
                  <p className="font-bold">
                    Cada niño aprende mejor cuando se siente seguro, respetado y acompañado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <Target size={26} />
            </div>

            <h3 className="mt-5 text-2xl font-black text-slate-950">
              {about.mission.title}
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              {about.mission.description}
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Eye size={26} />
            </div>

            <h3 className="mt-5 text-2xl font-black text-slate-950">
              {about.vision.title}
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              {about.vision.description}
            </p>
          </article>
        </div>

        <div className="mt-16 rounded-[2rem] bg-slate-900 p-8 text-white md:p-10">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="font-semibold text-amber-400">Nuestros valores</p>

              <h3 className="mt-3 text-3xl font-black tracking-tight">
                Principios que guían nuestro acompañamiento.
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-3 rounded-2xl bg-white/10 p-4"
                >
                  <CheckCircle2 className="shrink-0 text-amber-400" />
                  <p className="font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}