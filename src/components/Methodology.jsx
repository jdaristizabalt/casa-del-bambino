import { Eye, Home, HandHeart, LineChart } from "lucide-react";
import { siteContent } from "../data/siteContent";

const icons = [Eye, Home, HandHeart, LineChart];

export default function Methodology() {
  const { methodology } = siteContent;

  return (
    <section id="metodologia" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold text-amber-600">Metodología</p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            {methodology.title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {methodology.description}
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {methodology.steps.map((step, index) => {
            const Icon = icons[index];

            return (
              <article
                key={step.title}
                className="relative rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
              >
                <div className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                  {index + 1}
                </div>

                <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}