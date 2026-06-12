import {
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Palette,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { siteContent } from "../data/siteContent";

const icons = [BookOpen, GraduationCap, Palette, HeartHandshake];

export default function Services() {
  const { servicesIntro, services } = siteContent;

  return (
    <section id="servicios" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="font-semibold text-amber-600">Servicios</p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              {servicesIntro.title}
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            {servicesIntro.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[index];

            return (
              <article
                key={service.title}
                className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-slate-900/10"
              >
                <div className="flex flex-col gap-6 lg:flex-row">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-amber-100 text-amber-700 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                    <Icon size={32} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-2xl font-black text-slate-950">
                          {service.title}
                        </h3>

                        <p className="mt-2 inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-100">
                          {service.age}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 leading-7 text-slate-600">
                      {service.description}
                    </p>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {service.includes.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-3 rounded-2xl bg-white p-3"
                        >
                          <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          />
                          <p className="text-sm font-semibold text-slate-700">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>

                    <a
                      href="#contacto"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-700 transition hover:text-slate-950"
                    >
                      Solicitar información
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}