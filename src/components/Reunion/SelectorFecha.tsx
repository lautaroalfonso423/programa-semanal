"use client"

import { Calendar } from "lucide-react"

type SelectorFechaActivaProps = {
  etiquetaDia: string
  fechasActivas: string[]
  fechaSeleccionada: string
  fechaMostrada?: string
  onSelectFecha: (fecha: string) => void
}

export function SelectorFechaActiva({
  etiquetaDia,
  fechasActivas,
  fechaSeleccionada,
  fechaMostrada,
  onSelectFecha,
}: SelectorFechaActivaProps) {
  if (fechasActivas.length === 0 || !fechaSeleccionada) return null

  const textoFecha = fechaMostrada || fechaSeleccionada

  return (
    <div className="flex flex-col items-center gap-3.5 py-5 px-4 w-full">
      {fechasActivas.length > 1 && (
        <div className="w-full max-w-full overflow-x-auto pb-1">
          <div className="flex items-center justify-start sm:justify-center gap-2.5 min-w-max mx-auto px-1">
            {fechasActivas.map((fecha) => {
              const activa = fechaSeleccionada === fecha
              return (
                <button
                  key={fecha}
                  type="button"
                  onClick={() => onSelectFecha(fecha)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-bold border transition-all cursor-pointer flex items-center gap-2 ${
                    activa
                      ? "bg-indigo-600/10 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-600 shadow-sm"
                      : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600"
                  }`}
                >
                  <span>{fecha}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-md uppercase tracking-wider ${
                      activa
                        ? "bg-indigo-600 text-white"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                    }`}
                  >
                    {activa ? "Viendo" : "Cambiar"}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white shadow-md text-base font-black tracking-wide">
        <Calendar className="w-5 h-5 shrink-0" />
        <span>
          {etiquetaDia}: {textoFecha}
        </span>
      </div>
    </div>
  )
}