"use client";

import { FormEvent, useEffect, useState } from "react";
import type { CartaGuardada } from "@/lib/santa";
import {
  Poinsettia,
  Reindeer,
  Snowman,
  WatermarkBackground,
} from "@/components/ChristmasDecor";

const SUGERENCIAS_RAPIDAS = [
  "Este año me porté muy bien y ayudé en casa.",
  "Deseo mucha salud y alegría para toda mi familia.",
  "Me gustaría recibir un libro de aventuras y un rompecabezas.",
  "¡Gracias por tu trabajo con los elfos y Rodolfo!",
];

const MAX_CARACTERES = 500;

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tabActiva, setTabActiva] = useState<"postal" | "recientes">("postal");
  const [postalActual, setPostalActual] = useState<CartaGuardada | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaGuardada[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(false);

  const cargarCartasRecientes = async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial
    } finally {
      setCargandoRecientes(false);
    }
  };

  useEffect(() => {
    let cancelado = false;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelado && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Silencioso en carga inicial
      });
    return () => {
      cancelado = true;
    };
  }, []);

  const agregarSugerencia = (texto: string) => {
    setError(null);
    setCarta((prev) => {
      const base = prev.trim();
      if (!base) return texto.slice(0, MAX_CARACTERES);
      const combinado = `${base} ${texto}`;
      return combinado.slice(0, MAX_CARACTERES);
    });
  };

  const manejarEnvio = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!nombre.trim() || !ciudad.trim() || !carta.trim()) {
      setError("Por favor completa tu nombre, tu ciudad y tu carta para Santa.");
      return;
    }

    setEnviando(true);
    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombre.trim(),
          ciudad: ciudad.trim(),
          carta: carta.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No pudimos enviar tu carta. Intenta de nuevo.");
        return;
      }

      setPostalActual(data.carta);
      setTabActiva("postal");
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError("Ocurrió un error de conexión. Intenta nuevamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#fdf6ec] text-[#2b1d16]">
      <WatermarkBackground />
      <header className="relative z-10 border-b border-[#e7d5be] bg-gradient-to-r from-[#8b1e24] via-[#a3262c] to-[#8b1e24] text-[#fffaf2] shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f7d996]">
              <span>Servicio Postal del Polo Norte</span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              La Correspondencia de Santa
            </h1>
            <p className="max-w-2xl text-sm text-[#fdebd3] sm:text-base">
              Escribe tu carta navideña y recibe una postal personalizada desde el
              taller de Santa Claus.
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <Reindeer className="h-16 w-16 drop-shadow-md" />
            <Snowman className="h-16 w-16 drop-shadow-md" />
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 2 Nochebuenas grandes (triple tamaño) en esquinas opuestas */}
        <Poinsettia className="pointer-events-none fixed -left-16 top-20 z-0 hidden h-72 w-72 -rotate-12 opacity-85 drop-shadow-lg lg:block" />
        <Poinsettia className="pointer-events-none fixed -bottom-16 -right-16 z-0 hidden h-72 w-72 rotate-12 opacity-85 drop-shadow-lg lg:block" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Panel izquierdo: Formulario */}
          <section className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#e5d2b8] bg-[#fffdf9]/95 p-6 shadow-md backdrop-blur-xs sm:p-8">
              <Poinsettia className="pointer-events-none absolute right-4 top-4 h-9 w-9 opacity-90" />
              <div className="mb-6 pr-10">
                <h2 className="font-display text-xl font-bold text-[#7c1b21]">
                  Escribe tu carta
                </h2>
                <p className="mt-1 text-sm text-[#6b5244]">
                  Cuéntale a Santa quién eres, desde dónde escribes y tus
                  mejores deseos.
                </p>
              </div>

              <form onSubmit={manejarEnvio} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="mb-1.5 block text-sm font-semibold text-[#3d291e]"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Sofía"
                      maxLength={80}
                      className="w-full rounded-xl border border-[#d9c2a3] bg-white px-3.5 py-2.5 text-sm text-[#2b1d16] placeholder-[#9e8777] shadow-inner focus:border-[#8b1e24] focus:outline-none focus:ring-2 focus:ring-[#8b1e24]/20"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ciudad"
                      className="mb-1.5 block text-sm font-semibold text-[#3d291e]"
                    >
                      Tu ciudad
                    </label>
                    <input
                      id="ciudad"
                      type="text"
                      value={ciudad}
                      onChange={(e) => setCiudad(e.target.value)}
                      placeholder="Ej. Ciudad de México"
                      maxLength={80}
                      className="w-full rounded-xl border border-[#d9c2a3] bg-white px-3.5 py-2.5 text-sm text-[#2b1d16] placeholder-[#9e8777] shadow-inner focus:border-[#8b1e24] focus:outline-none focus:ring-2 focus:ring-[#8b1e24]/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="carta"
                      className="block text-sm font-semibold text-[#3d291e]"
                    >
                      Tu carta para Santa
                    </label>
                    <span
                      className={`text-xs font-medium ${
                        carta.length >= MAX_CARACTERES
                          ? "text-[#9e1c24]"
                          : "text-[#7a6254]"
                      }`}
                    >
                      {carta.length}/{MAX_CARACTERES}
                    </span>
                  </div>
                  <textarea
                    id="carta"
                    rows={5}
                    value={carta}
                    onChange={(e) =>
                      setCarta(e.target.value.slice(0, MAX_CARACTERES))
                    }
                    placeholder="Querido Santa, este año..."
                    className="w-full resize-y rounded-xl border border-[#d9c2a3] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#2b1d16] placeholder-[#9e8777] shadow-inner focus:border-[#8b1e24] focus:outline-none focus:ring-2 focus:ring-[#8b1e24]/20"
                    required
                  />
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6b5244]">
                    Sugerencias rápidas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                      <button
                        key={sugerencia}
                        type="button"
                        onClick={() => agregarSugerencia(sugerencia)}
                        className="rounded-full border border-[#dcc3a1] bg-[#faf1e4] px-3 py-1.5 text-left text-xs font-medium text-[#5c3d2e] transition hover:border-[#8b1e24] hover:bg-[#f4e4ce]"
                      >
                        + {sugerencia}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#e3a3a7] bg-[#fdf0f1] px-4 py-3 text-sm font-medium text-[#8b1e24]"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={enviando}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f5c3b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#184a2f] focus:outline-none focus:ring-2 focus:ring-[#1f5c3b]/40 disabled:cursor-not-allowed disabled:opacity-75"
                >
                  {enviando
                    ? "Los elfos están entregando tu carta..."
                    : "Enviar carta al Polo Norte"}
                </button>
              </form>
            </div>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section className="lg:col-span-6">
            <div className="relative flex h-full flex-col rounded-2xl border border-[#e5d2b8] bg-[#fffdf9]/95 p-6 shadow-md backdrop-blur-xs sm:p-8">
              <Poinsettia className="pointer-events-none absolute right-4 top-4 h-9 w-9 opacity-90" />
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#efe2d0] pb-4 pr-10">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1f5c3b]">
                    Buzón Postal Navideño
                  </h2>
                  <p className="text-xs text-[#6b5244]">
                    Correo directo desde el Polo Norte
                  </p>
                </div>

                <div className="flex rounded-xl bg-[#f3e7d7] p-1">
                  <button
                    type="button"
                    onClick={() => setTabActiva("postal")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      tabActiva === "postal"
                        ? "bg-[#8b1e24] text-white shadow-sm"
                        : "text-[#5c4336] hover:text-[#2b1d16]"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    onClick={() => setTabActiva("recientes")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      tabActiva === "recientes"
                        ? "bg-[#8b1e24] text-white shadow-sm"
                        : "text-[#5c4336] hover:text-[#2b1d16]"
                    }`}
                  >
                    Cartas recientes ({cartasRecientes.length})
                  </button>
                </div>
              </div>

              {tabActiva === "postal" ? (
                <div className="flex flex-1 flex-col justify-center">
                  {enviando ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dcc3a1] bg-[#fcf6ec] px-6 py-14 text-center">
                      <div className="mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#e5d2b8] border-t-[#8b1e24]" />
                      <p className="text-base font-semibold text-[#7c1b21]">
                        Los elfos están entregando tu carta...
                      </p>
                      <p className="mt-1 text-sm text-[#6b5244]">
                        Rodolfo prepara el trineo para traer la respuesta.
                      </p>
                    </div>
                  ) : postalActual ? (
                    <article className="relative overflow-hidden rounded-2xl border-2 border-[#d4b68c] bg-[#fff9ef] p-6 shadow-inner">
                      <div className="mb-4 flex items-start justify-between gap-4 border-b border-dashed border-[#d9c2a3] pb-4">
                        <div>
                          <span className="inline-block rounded-full bg-[#e6f2eb] px-3 py-1 text-xs font-semibold text-[#1f5c3b]">
                            Matasellos: Polo Norte
                          </span>
                          <p className="mt-2 text-xs text-[#6b5244]">
                            Para:{" "}
                            <strong className="text-[#2b1d16]">
                              {postalActual.nombre}
                            </strong>{" "}
                            ({postalActual.ciudad})
                          </p>
                        </div>
                        <div className="flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded border-2 border-[#8b1e24] bg-[#fdf0f1] text-center text-[10px] font-bold uppercase leading-tight text-[#8b1e24]">
                          <span>Polo</span>
                          <span>Norte</span>
                        </div>
                      </div>

                      <div className="whitespace-pre-line text-sm leading-relaxed text-[#2b1d16] sm:text-base">
                        {postalActual.respuesta}
                      </div>
                    </article>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#dcc3a1] bg-[#fcf6ec] px-6 py-14 text-center">
                      <p className="text-base font-semibold text-[#5c3d2e]">
                        Tu postal de Santa aparecerá aquí
                      </p>
                      <p className="mt-1 max-w-sm text-sm text-[#7a6254]">
                        Completa el formulario de la izquierda y envíala al Polo
                        Norte para recibir una respuesta festiva.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 space-y-3 overflow-y-auto pr-1 max-h-[460px]">
                  {cargandoRecientes && cartasRecientes.length === 0 ? (
                    <p className="py-8 text-center text-sm text-[#6b5244]">
                      Cargando cartas recientes...
                    </p>
                  ) : cartasRecientes.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-[#dcc3a1] bg-[#fcf6ec] px-6 py-12 text-center">
                      <p className="text-sm font-medium text-[#5c3d2e]">
                        Aún no hay cartas en el buzón. ¡Sé la primera persona en
                        escribirle a Santa!
                      </p>
                    </div>
                  ) : (
                    cartasRecientes.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#e5d2b8] bg-[#fcf7ef] p-4 transition hover:border-[#c9aa82]"
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#7c1b21]">
                            {item.nombre} ·{" "}
                            <span className="font-medium text-[#5c4336]">
                              {item.ciudad}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setPostalActual(item);
                              setTabActiva("postal");
                            }}
                            className="text-xs font-semibold text-[#1f5c3b] underline-offset-2 hover:underline"
                          >
                            Ver postal
                          </button>
                        </div>
                        <p className="text-sm text-[#3d291e]">{item.carta}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
