import { Menu, X, Heart } from "lucide-react";
import { useState } from "react";
import { siteContent } from "../data/siteContent";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-amber-100 text-slate-900">
            {!logoError ? (
              <img
                src="/logo-casa-bambino.png"
                alt="Logo Fundación Casa del Bambino"
                className="h-full w-full object-contain p-1"
                onError={() => setLogoError(true)}
              />
            ) : (
              <Heart size={24} fill="currentColor" />
            )}
          </div>

          <div>
            <p className="text-base font-bold leading-tight text-slate-900">
              Casa del Bambino
            </p>
            <p className="text-xs text-slate-500">Fundación educativa</p>
          </div>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {siteContent.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-amber-600"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contacto"
          className="hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-900 md:inline-flex"
        >
          Contáctanos
        </a>

        <button
          className="inline-flex rounded-xl border border-slate-200 p-2 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {siteContent.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-slate-700"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="rounded-full bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Contáctanos
            </a>
          </div>
        </div>
      )}
    </header>
  );
}