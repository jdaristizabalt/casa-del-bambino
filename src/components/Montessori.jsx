import { CheckCircle2 } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Montessori() {
  const { montessori } = siteContent;

  return (
    <section id="montessori" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-3xl">
          <p className="font-semibold text-emerald-600">Método educativo</p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            {montessori.title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {montessori.description}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {montessori.principles.map((principle) => (
            <div
              key={principle}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <CheckCircle2 className="text-emerald-600" size={28} />
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {principle}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}