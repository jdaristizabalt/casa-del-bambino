import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { siteContent } from "../data/siteContent";

export default function FAQ() {
  const { faq, contact } = siteContent;
  const [openIndex, setOpenIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("Todas");

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  const filteredItems = useMemo(() => {
    if (activeCategory === "Todas") {
      return faq.items;
    }

    return faq.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, faq.items]);

  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-700">
              <HelpCircle size={34} />
            </div>

            <p className="mt-6 font-semibold text-amber-600">FAQ</p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              {faq.subtitle}
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              {faq.description}
            </p>

            <div className="mt-8 rounded-[2rem] bg-slate-900 p-6 text-white">
              <h3 className="text-2xl font-black">{faq.cta.title}</h3>

              <p className="mt-3 leading-7 text-slate-300">
                {faq.cta.description}
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-black text-slate-950 transition hover:bg-amber-300"
              >
                <MessageCircle size={20} />
                {faq.cta.button}
              </a>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-3">
              {faq.categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setOpenIndex(0);
                    }}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                        : "bg-slate-50 text-slate-700 ring-1 ring-slate-200 hover:bg-amber-100 hover:text-slate-950"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 space-y-4">
              {filteredItems.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <article
                    key={`${item.category}-${item.question}`}
                    className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:border-amber-200 hover:bg-amber-50/40"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-start justify-between gap-5 px-6 py-5 text-left"
                    >
                      <div>
                        <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-black text-amber-700 ring-1 ring-amber-100">
                          {item.category}
                        </span>

                        <h3 className="mt-3 text-lg font-black leading-7 text-slate-950 md:text-xl">
                          {item.question}
                        </h3>
                      </div>

                      <div
                        className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition ${
                          isOpen ? "rotate-180 bg-amber-400 text-slate-950" : ""
                        }`}
                      >
                        <ChevronDown size={20} />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6">
                        <div className="rounded-3xl bg-white p-5">
                          <p className="leading-7 text-slate-600">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {filteredItems.length === 0 && (
              <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center">
                <p className="font-bold text-slate-900">
                  No hay preguntas disponibles en esta categoría.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}