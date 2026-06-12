import { CheckCircle2, HeartHandshake } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Benefits() {
  const { benefits } = siteContent;

  return (
    <section className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:items-center">
        <div>
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-400 text-slate-900">
            <HeartHandshake size={34} />
          </div>

          <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
            {benefits.title}
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            {benefits.description}
          </p>
        </div>

        <div className="grid gap-4">
          {benefits.items.map((benefit) => (
            <div
              key={benefit}
              className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" />
              <p className="font-semibold text-slate-800">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}