"use client"

import { useEffect, useMemo, useState } from "react"
import { Calendar, Mic2, BookOpen } from "lucide-react"
import { SelectorFechaActiva } from "./SelectorFecha";

type ControlAtalaya = {
  Domingo?: string
  Permisos_Reunion_Fin_Semana?: string
}

type Atalaya = {
  Dia_Fin_Semana: string
  Presidente: string
  Cantico_inicio: string
  Titulo_Discurso: string
  Discursante: string
  Congregacion: string
  Cantico_intermedio: string
  Conductor_Atalaya: string
  Lector_atalaya: string
  Cantico_final: string
  Oracion_Final: string
  Grupo_Limpieza: string
  Encargado: string
}

const SHEET_ID = "1uLNHtuM2fcaaCaIXh5lGy-Im5vou6uItiM8YjgiLmL4"

const normalizarFecha = (fecha: string) => {
  if (!fecha) return ""
  return fecha
    .trim()
    .split("/")
    .map((parte) => parseInt(parte, 10).toString())
    .join("/")
}

function FilaResumen({ label, valor }: { label: string; valor?: string }) {
  return (
    <div className="flex justify-between items-center py-2 px-1 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0 text-base">
      <span className="font-semibold text-zinc-500 dark:text-zinc-400">{label}:</span>
      <strong className="text-zinc-900 dark:text-zinc-100 font-extrabold">{valor || "—"}</strong>
    </div>
  )
}

function EncabezadoSeccion({ icon, titulo }: { icon: React.ReactNode; titulo: string }) {
  return (
    <header className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
      <span className="text-indigo-600 dark:text-indigo-400 shrink-0">{icon}</span>
      <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
        {titulo}
      </h3>
    </header>
  )
}

export default function FinDeSemana() {
  const [fechasActivas, setFechasActivas] = useState<string[]>([])
  const [fechaSeleccionada, setFechaSeleccionada] = useState<string>("")
  const [atalayaRows, setAtalayaRows] = useState<Atalaya[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true)
        setError(null)

        const fetchTabla = async (nombre: string) => {
          const res = await fetch(`https://opensheet.elk.sh/${SHEET_ID}/${nombre}`)
          if (!res.ok) throw new Error(`No se encontraron datos en ${nombre}`)
          return await res.json()
        }

        const [controlData, rowsData]: [ControlAtalaya[], Atalaya[]] = await Promise.all([
          fetchTabla("Tabla_Principal"),
          fetchTabla("Tabla_Atalaya"),
        ])

        const activas = Array.from(
          new Set(
            controlData
              .filter((e) => e.Permisos_Reunion_Fin_Semana?.trim() === "active" && e.Domingo?.trim())
              .map((e) => e.Domingo!.trim())
          )
        )

        if (activas.length === 0) {
          setError("No hay ninguna reunión de fin de semana activa en este momento.")
          return
        }

        setFechasActivas(activas)
        setFechaSeleccionada(activas[0])
        setAtalayaRows(rowsData)
      } catch (err: any) {
        setError(err.message || "Error al cargar el programa de fin de semana.")
      } finally {
        setLoading(false)
      }
    }

    cargarDatos()
  }, [])

  const data = useMemo(() => {
    if (!fechaSeleccionada) return null
    const normalizada = normalizarFecha(fechaSeleccionada)
    return atalayaRows.find((e) => normalizarFecha(e.Dia_Fin_Semana) === normalizada) || null
  }, [atalayaRows, fechaSeleccionada])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <p className="text-base text-zinc-400 animate-pulse">
          Cargando la Reunión del Fin de Semana...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
        <p className="text-base text-red-500 font-semibold">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full space-y-2 pb-10 text-base">
      {/* FILTRO DE FECHAS ACTIVAS */}
 <SelectorFechaActiva
  etiquetaDia="Domingo"
  fechasActivas={fechasActivas}
  fechaSeleccionada={fechaSeleccionada}
  fechaMostrada={data?.Dia_Fin_Semana}
  onSelectFecha={setFechaSeleccionada}
/>
      {!data ? (
        <div className="max-w-md mx-auto mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
          <p className="text-base text-amber-700 dark:text-amber-300 font-semibold">
            El control está activo para &ldquo;{fechaSeleccionada}&rdquo;, pero no se encontró un programa de Atalaya con esa fecha.
          </p>
        </div>
      ) : (
        <>
          {/* INICIO Y DISCURSO PÚBLICO */}
          <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-3.5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-indigo-500/15 p-3.5 rounded-xl">
              <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400 uppercase">Presidente:</span>
              <span className="text-base font-black text-indigo-600 dark:text-indigo-400">
                {data.Presidente || "—"}
              </span>
            </div>

            <FilaResumen
              label="Cántico de Inicio"
              valor={data.Cantico_inicio ? `Canción ${data.Cantico_inicio}` : "—"}
            />

            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5">
              <EncabezadoSeccion icon={<Mic2 className="w-6 h-6" />} titulo="Discurso Público" />
              <div className="flex justify-between items-center gap-2">
                <p className="text-base font-black text-indigo-600 dark:text-indigo-400">
                  {data.Titulo_Discurso || "—"}
                </p>
                <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-900 px-2.5 py-1 rounded-lg shrink-0">
                  (30 mins.)
                </span>
              </div>
              <div className="space-y-1.5 text-base pt-1">
                <p className="font-extrabold text-zinc-900 dark:text-zinc-100">
                  Orador: <span className="font-normal">{data.Discursante || "—"}</span>
                </p>
                <p className="font-extrabold text-zinc-900 dark:text-zinc-100">
                  Congregación: <span className="font-normal">{data.Congregacion || "—"}</span>
                </p>
              </div>
            </div>
          </section>

          {/* ESTUDIO DE LA ATALAYA Y CIERRE */}
          <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-3.5 shadow-sm">
            <FilaResumen
              label="Cántico Intermedio"
              valor={data.Cantico_intermedio ? `Canción ${data.Cantico_intermedio}` : "—"}
            />

            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2 text-base">
              <EncabezadoSeccion icon={<BookOpen className="w-6 h-6" />} titulo="Estudio de la Atalaya" />
              <div className="flex justify-between items-center gap-4">
                <span className="font-extrabold text-zinc-500 dark:text-zinc-400">Conductor:</span>
                <span className="font-black text-zinc-900 dark:text-zinc-100">
                  {data.Conductor_Atalaya || "—"}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-700/40">
                <span className="font-extrabold text-zinc-500 dark:text-zinc-400">Lector:</span>
                <span className="font-black text-zinc-900 dark:text-zinc-100">
                  {data.Lector_atalaya || "—"}
                </span>
              </div>
            </div>

            <div className="pt-2 space-y-1 text-base">
              <FilaResumen
                label="Cántico Final"
                valor={data.Cantico_final ? `Canción ${data.Cantico_final}` : "—"}
              />
              <FilaResumen label="Oración Final" valor={data.Oracion_Final} />

              {data.Grupo_Limpieza && (
                <div className="p-3.5 mt-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <span className="text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Limpieza del Salón
                  </span>
                  <span className="text-base font-black text-zinc-900 dark:text-zinc-100">
                    {data.Grupo_Limpieza} | {data.Encargado || ""}
                  </span>
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  )
}