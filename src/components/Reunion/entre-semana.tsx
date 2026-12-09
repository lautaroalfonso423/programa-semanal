"use client"

import { useEffect, useMemo, useState } from "react"
import { Calendar, BookOpen, Users, Heart } from "lucide-react"
import { SelectorFechaActiva } from "./SelectorFecha";

type TablaPrincipal = {
  Miercoles: string
  Permisos_Reunion_Entre_Semana: string
}

type Tesoro = {
  Dia_Tesoros: string
  Presidente: string
  "Sala B": string
  Cantico: string
  Oracion: string
  Titulo_Tesoros: string
  Discursante: string
  Conductor_Perlas: string
  Lectura_Biblia: string
  Lector_A: string
  Lector_B: string
}

type Maestro = {
  Dia_Mejores_Maestros: string
  Titulo: string
  Tiempo: string
  Asignados_Sala_A: string
  Asignados_Sala_B: string
}

type VidaCristiana = {
  Dia_Vida_Cristiana: string
  Cantico_Intermedio: string
  Primer_Discurso: string
  Tiempo_P: string
  Discursante_Primer_Discurso: string
  Segundo_Discurso: string
  Tiempo_S: string
  Discursante_Segundo_Discurso: string
  Numero_Estudio_Biblico?: string
  Conductor_Lector: string
  Cantico_Final: string
  Oracion_Final: string
  Grupo_Limpieza: string
  Encargado: string
}

const SHEET_ID = "1uLNHtuM2fcaaCaIXh5lGy-Im5vou6uItiM8YjgiLmL4"

function FilaDato({ label, valor }: { label: string; valor?: string }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0">
      <span className="font-semibold text-zinc-500 dark:text-zinc-400">{label}:</span>
      <strong className="text-zinc-900 dark:text-zinc-100 font-extrabold">{valor || "—"}</strong>
    </div>
  )
}

function BadgeTiempo({ minutos }: { minutos?: string }) {
  return (
    <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-900 px-2.5 py-1 rounded-lg shrink-0">
      ({minutos || "—"} mins.)
    </span>
  )
}

function TarjetaAsignacion({
  titulo,
  tiempo,
  etiquetaPersona,
  persona,
}: {
  titulo: string
  tiempo?: string
  etiquetaPersona: string
  persona?: string
}) {
  return (
    <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5">
      <div className="flex justify-between items-center gap-2">
        <p className="text-base font-black text-indigo-600 dark:text-indigo-400">{titulo}</p>
        <BadgeTiempo minutos={tiempo} />
      </div>
      <p className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 pt-1">
        {etiquetaPersona}: <span className="font-normal">{persona || "—"}</span>
      </p>
    </div>
  )
}

export default function EntreSemana() {
  const [fechasActivas, setFechasActivas] = useState<string[]>([])
  const [fechaSeleccionada, setFechaSeleccionada] = useState<string>("")
  const [tesorosAll, setTesorosAll] = useState<Tesoro[]>([])
  const [maestrosAll, setMaestrosAll] = useState<Maestro[]>([])
  const [vidaAll, setVidaAll] = useState<VidaCristiana[]>([])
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

        const controlData: TablaPrincipal[] = await fetchTabla("Tabla_Principal")
        const activas = Array.from(
          new Set(
            controlData
              .filter((e) => e.Permisos_Reunion_Entre_Semana?.trim() === "active" && e.Miercoles?.trim())
              .map((e) => e.Miercoles.trim())
          )
        )

        if (activas.length === 0) {
          setError("No hay ninguna reunión entre semana activa en este momento.")
          return
        }

        const [tesorosData, maestrosData, vidaData] = await Promise.all([
          fetchTabla("Tesoros"),
          fetchTabla("3"),
          fetchTabla("4"),
        ])

        setFechasActivas(activas)
        setFechaSeleccionada(activas[0])
        setTesorosAll(tesorosData)
        setMaestrosAll(maestrosData)
        setVidaAll(vidaData)
      } catch (err: any) {
        setError(err.message || "Error al cargar el programa.")
      } finally {
        setLoading(false)
      }
    }

    cargarDatos()
  }, [])

  const tesoros = useMemo(
    () => tesorosAll.filter((e) => e.Dia_Tesoros?.trim() === fechaSeleccionada),
    [tesorosAll, fechaSeleccionada]
  )

  const maestros = useMemo(
    () => maestrosAll.filter((e) => e.Dia_Mejores_Maestros?.trim() === fechaSeleccionada),
    [maestrosAll, fechaSeleccionada]
  )

  const vida = useMemo(
    () => vidaAll.filter((e) => e.Dia_Vida_Cristiana?.trim() === fechaSeleccionada),
    [vidaAll, fechaSeleccionada]
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <p className="text-base text-zinc-400 animate-pulse">Cargando la Reunión Entre Semana...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
        <p className="text-base text-red-500 font-medium">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full space-y-2 pb-10 text-base">
      {/* FILTRO DE FECHAS ACTIVAS */}
      <SelectorFechaActiva
  etiquetaDia="Miércoles"
  fechasActivas={fechasActivas}
  fechaSeleccionada={fechaSeleccionada}
  onSelectFecha={setFechaSeleccionada}
/>

      {/* TESOROS DE LA BIBLIA */}
      {tesoros.length > 0 && (
        <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-4 shadow-sm">
          {tesoros.map((t, i) => (
            <div key={i} className="space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-indigo-500/15 p-3.5 rounded-xl">
                <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400 uppercase">Presidente:</span>
                <span className="text-base sm:text-lg font-black text-indigo-600 dark:text-indigo-400">
                  {t.Presidente || "—"}
                </span>
              </div>

              <div className="space-y-1 text-base text-zinc-800 dark:text-zinc-200 px-1">
                <FilaDato label="Sala B" valor={t["Sala B"]} />
                <FilaDato label="Cántico" valor={t.Cantico ? `Canción ${t.Cantico}` : "—"} />
                <FilaDato label="Oración" valor={t.Oracion} />
              </div>

              <div className="space-y-3 pt-1">
                <header className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
                    Tesoros de la Biblia
                  </h3>
                </header>

                <TarjetaAsignacion
                  titulo={`1. ${t.Titulo_Tesoros || "—"}`}
                  tiempo="10"
                  etiquetaPersona="Discursante"
                  persona={t.Discursante}
                />

                <TarjetaAsignacion
                  titulo="2. Busquemos perlas escondidas"
                  tiempo="10"
                  etiquetaPersona="Conductor"
                  persona={t.Conductor_Perlas}
                />

                <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5">
                  <div className="flex justify-between items-center gap-2">
                    <p className="text-base font-black text-indigo-600 dark:text-indigo-400">3. Lectura de la Biblia</p>
                    <BadgeTiempo minutos="4" />
                  </div>

                  {t.Lectura_Biblia && (
                    <p className="text-base font-extrabold text-zinc-800 dark:text-zinc-200">
                      Lectura Semanal: <span className="font-normal">{t.Lectura_Biblia}</span>
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-2 text-base border-t border-zinc-200 dark:border-zinc-700/40">
                    <p className="font-bold text-zinc-900 dark:text-zinc-100">
                      Lector Sala A: <span className="font-normal">{t.Lector_A || "—"}</span>
                    </p>
                    <p className="font-bold text-zinc-900 dark:text-zinc-100">
                      Lector Sala B: <span className="font-normal">{t.Lector_B || "—"}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* MEJORES MAESTROS */}
      {maestros.length > 0 && (
        <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-4 shadow-sm">
          <header className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
              Seamos Mejores Maestros
            </h3>
          </header>

          <div className="space-y-3">
            {maestros.map((m, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5"
              >
                <div className="flex justify-between items-center gap-2">
                  <p className="text-base font-black text-indigo-600 dark:text-indigo-400">{m.Titulo || "—"}</p>
                  <BadgeTiempo minutos={m.Tiempo} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-base pt-1">
                  <p className="font-bold text-zinc-900 dark:text-zinc-100">
                    Sala A: <span className="font-normal">{m.Asignados_Sala_A || "—"}</span>
                  </p>
                  <p className="font-bold text-zinc-900 dark:text-zinc-100">
                    Sala B: <span className="font-normal">{m.Asignados_Sala_B || "—"}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* NUESTRA VIDA CRISTIANA */}
      {vida.length > 0 && (
        <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-4 shadow-sm">
          <header className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <Heart className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
              Nuestra Vida Cristiana
            </h3>
          </header>

          {vida.map((v, i) => (
            <div key={i} className="space-y-3.5">
              <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 text-base">
                <span className="font-bold text-zinc-500 dark:text-zinc-400">Cántico intermedio:</span>
                <strong className="text-zinc-900 dark:text-zinc-100 font-black">
                  Canción {v.Cantico_Intermedio || "—"}
                </strong>
              </div>

              <div className="space-y-3 pt-1">
                {v.Primer_Discurso && (
                  <TarjetaAsignacion
                    titulo={v.Primer_Discurso}
                    tiempo={v.Tiempo_P}
                    etiquetaPersona="Discursante"
                    persona={v.Discursante_Primer_Discurso}
                  />
                )}

                {v.Segundo_Discurso && (
                  <TarjetaAsignacion
                    titulo={v.Segundo_Discurso}
                    tiempo={v.Tiempo_S}
                    etiquetaPersona="Discursante"
                    persona={v.Discursante_Segundo_Discurso}
                  />
                )}

                {v.Conductor_Lector && (
                  <TarjetaAsignacion
                    titulo={`${v.Numero_Estudio_Biblico ? `${v.Numero_Estudio_Biblico}. ` : ""}Estudio Bíblico de la Congregación`}
                    tiempo="30"
                    etiquetaPersona="Conductor y Lector"
                    persona={v.Conductor_Lector}
                  />
                )}
              </div>

              <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-3 text-base">
                <div className="flex justify-between py-1.5">
                  <span className="font-bold text-zinc-500 dark:text-zinc-400">Cántico Final y Oración:</span>
                  <strong className="text-zinc-900 dark:text-zinc-100 font-black">
                    {v.Cantico_Final ? `Canción ${v.Cantico_Final} / ${v.Oracion_Final || "—"}` : "—"}
                  </strong>
                </div>

                {v.Grupo_Limpieza && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <span className="text-sm font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Limpieza del Salón
                    </span>
                    <span className="text-base font-black text-zinc-900 dark:text-zinc-100">
                      {v.Grupo_Limpieza} {v.Encargado ? `(${v.Encargado})` : ""}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  )
}