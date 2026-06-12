import { ImageIcon, X, ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { siteContent } from "../data/siteContent";

function GalleryCard({ item, onOpen }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
      <div className="relative h-72 overflow-hidden bg-slate-100">
        {!imageError ? (
          <button
            type="button"
            onClick={() => onOpen(item)}
            className="h-full w-full"
            aria-label={`Ver imagen de ${item.title}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          </button>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-100 via-white to-emerald-100 px-6 text-center text-slate-700">
            <ImageIcon size={46} />
            <p className="mt-4 text-base font-black">Imagen pendiente</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Agrega la foto en:
            </p>
            <p className="mt-1 break-all rounded-xl bg-white/70 px-3 py-2 text-xs font-semibold text-slate-600">
              public{item.image}
            </p>
          </div>
        )}

        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-black text-slate-800 shadow-sm backdrop-blur">
          {item.category}
        </div>

        {!imageError && (
          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/90 text-white opacity-0 transition group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-black text-slate-950">{item.title}</h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Gallery() {
  const { gallery } = siteContent;
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = useMemo(() => {
    const uniqueCategories = gallery.items.map((item) => item.category);
    return ["Todos", ...new Set(uniqueCategories)];
  }, [gallery.items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Todos") {
      return gallery.items;
    }

    return gallery.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallery.items]);

  return (
    <section id="galeria" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="font-semibold text-amber-600">{gallery.title}</p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
              {gallery.subtitle}
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-600">
              {gallery.description}
            </p>

            <p className="mt-4 rounded-3xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm font-semibold leading-6 text-amber-800">
              {gallery.emptyState}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  isActive
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-amber-100 hover:text-slate-950"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <GalleryCard
              key={`${item.category}-${item.title}`}
              item={item}
              onOpen={setSelectedImage}
            />
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 px-5 py-10 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:bg-amber-400"
              aria-label="Cerrar imagen"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-[1.3fr_0.7fr]">
              <div className="h-[420px] bg-slate-100 md:h-[620px]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8">
                <p className="w-fit rounded-full bg-amber-100 px-4 py-1.5 text-xs font-black text-amber-800">
                  {selectedImage.category}
                </p>

                <h3 className="mt-5 text-3xl font-black text-slate-950">
                  {selectedImage.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {selectedImage.description}
                </p>

                <p className="mt-8 rounded-3xl bg-slate-50 p-5 text-sm font-semibold leading-6 text-slate-600">
                  Este espacio puede usarse para describir la actividad, el
                  ambiente, los materiales o el propósito pedagógico de la
                  imagen.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}