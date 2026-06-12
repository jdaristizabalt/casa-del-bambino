import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Contact() {
  const { contact } = siteContent;

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    contact.whatsappMessage
  )}`;

  return (
    <section id="contacto" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="font-semibold text-amber-400">Contacto</p>

            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
              {contact.subtitle}
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-300">
              {contact.description}
            </p>

            <div className="mt-8 grid gap-4">
              <div className="flex items-start gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                  <Phone size={22} />
                </div>

                <div>
                  <p className="font-bold text-white">Teléfono</p>
                  <p className="mt-1 text-slate-300">{contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400 text-slate-950">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <p className="font-bold text-white">WhatsApp</p>
                  <p className="mt-1 text-slate-300">
                    Escríbenos para recibir información personalizada.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-950">
                  <Mail size={22} />
                </div>

                <div>
                  <p className="font-bold text-white">Correo electrónico</p>
                  <p className="mt-1 break-all text-slate-300">
                    {contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="font-bold text-white">Ubicación</p>
                  <p className="mt-1 text-slate-300">{contact.location}</p>
                  <p className="mt-1 text-sm text-slate-400">
                    {contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl bg-white/10 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-950">
                  <Clock size={22} />
                </div>

                <div>
                  <p className="font-bold text-white">Horario de atención</p>
                  <p className="mt-1 text-slate-300">{contact.schedule}</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-black text-slate-950 shadow-lg shadow-amber-900/10 transition hover:bg-amber-300"
            >
              <MessageCircle size={20} />
              Escribir por WhatsApp
            </a>
          </div>

          <div className="grid gap-6">
            <form className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-2xl shadow-slate-950/20 md:p-8">
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-amber-600">
                  Formulario
                </p>

                <h3 className="mt-2 text-3xl font-black text-slate-950">
                  {contact.form.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {contact.form.description}
                </p>
              </div>

              <div className="mt-6 grid gap-4">
                <label className="grid gap-2 text-sm font-bold">
                  {contact.form.fields.name}
                  <input
                    className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                    placeholder="Escribe tu nombre"
                  />
                </label>

                <label className="grid gap-2 text-sm font-bold">
                  {contact.form.fields.phone}
                  <input
                    className="rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                    placeholder="Escribe tu número de contacto"
                  />
                </label>

                <label className="grid gap-2 text-sm font-bold">
                  {contact.form.fields.message}
                  <textarea
                    className="min-h-36 rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
                    placeholder="Cuéntanos qué información necesitas"
                  />
                </label>

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-black text-white transition hover:bg-amber-500 hover:text-slate-950"
                >
                  {contact.form.button}
                  <Send size={18} />
                </button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  Este formulario es visual por ahora. Luego podemos conectarlo
                  a correo, WhatsApp, Formspree, EmailJS o un backend.
                </p>
              </div>
            </form>

            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-4">
              <div className="overflow-hidden rounded-[1.5rem] bg-white">
                <div className="relative h-80 w-full overflow-hidden bg-slate-100">
                  <iframe
                    src={contact.map.embedUrl}
                    title="Mapa Fundación Casa del Bambino"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>

                <div className="bg-white p-5 text-slate-900">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wide text-amber-600">
                        {contact.map.title}
                      </p>

                      <h3 className="mt-1 text-xl font-black text-slate-950">
                        {contact.location}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {contact.map.description}
                      </p>
                    </div>

                    <a
                      href={contact.map.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-black text-white transition hover:bg-amber-400 hover:text-slate-950"
                    >
                      Abrir mapa
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}