"use client"

import { useEffect, useMemo, useState } from "react"
import { BookOpen, Heart, Users } from "lucide-react"
import { useCongregacionRecursos } from "@/src/hooks/useCongregacionRecursos"
import { urlTablaDesdeId } from "@/src/lib/congregacionConfig"
import { SelectorFechaActiva } from "./SelectorFecha"
import { BadgeTiempo, EncabezadoSeccion, FilaDato, Maestro, TablaPrincipal, TarjetaAsignacion, Tesoro, VidaCristiana } from "./Components/entreSemana"

const TABLA_PRINCIPAL = "Tabla_Principal"
const TABLA_TESOROS = "Tesoros"
const TABLA_MAESTROS = "3"
const TABLA_VIDA = "4"

export default function EntreSemana() {
    const {
        recursos,
        cargando: cargandoRecursos,
        error: errorRecursos,
    } = useCongregacionRecursos()

    const [fechasActivas, setFechasActivas] = useState<string[]>([])
    const [fechaSeleccionada, setFechaSeleccionada] = useState("")
    const [tesorosAll, setTesorosAll] = useState<Tesoro[]>([])
    const [maestrosAll, setMaestrosAll] = useState<Maestro[]>([])
    const [vidaAll, setVidaAll] = useState<VidaCristiana[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const sheetId = recursos.reunion_entre_semana?.valor

    useEffect(() => {
        if (cargandoRecursos) return

        if (errorRecursos) {
            setError(errorRecursos)
            setLoading(false)
            return
        }

        if (!sheetId) {
            setError("No hay tabla cargada para reunion_entre_semana.")
            setLoading(false)
            return
        }

        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const fetchTabla = async (nombreTabla: string) => {
                    const url = urlTablaDesdeId(sheetId, nombreTabla)
                    if (!url) throw new Error(`URL inválida para ${nombreTabla}`)
                    const res = await fetch(url)
                    if (!res.ok) throw new Error(`No se encontraron datos en ${nombreTabla}`)
                    return await res.json()
                }

                const controlData: TablaPrincipal[] = await fetchTabla(TABLA_PRINCIPAL)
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
                    fetchTabla(TABLA_TESOROS),
                    fetchTabla(TABLA_MAESTROS),
                    fetchTabla(TABLA_VIDA),
                ])

                setFechasActivas(activas)
                setFechaSeleccionada(activas[0])
                setTesorosAll(Array.isArray(tesorosData) ? tesorosData : [])
                setMaestrosAll(Array.isArray(maestrosData) ? maestrosData : [])
                setVidaAll(Array.isArray(vidaData) ? vidaData : [])
            } catch (err: any) {
                setError(err.message || "Error al cargar el programa.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [sheetId, cargandoRecursos, errorRecursos])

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

    if (loading || cargandoRecursos) {
        return (
            <p className="text-base text-zinc-400 animate-pulse py-12 text-center">
                Cargando la Reunión Entre Semana...
            </p>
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
            <SelectorFechaActiva
                etiquetaDia="Miércoles"
                fechasActivas={fechasActivas}
                fechaSeleccionada={fechaSeleccionada}
                onSelectFecha={setFechaSeleccionada}
            />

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

                            <div className="space-y-1 text-zinc-800 dark:text-zinc-200 px-1">
                                <FilaDato label="Sala B" valor={t["Sala B"]} />
                                <FilaDato label="Cántico" valor={t.Cantico ? `Canción ${t.Cantico}` : "—"} />
                                <FilaDato label="Oración" valor={t.Oracion} />
                            </div>

                            <div className="space-y-3 pt-1">
                                <EncabezadoSeccion icon={BookOpen} titulo="Tesoros de la Biblia" />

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
                                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-700/40 font-bold text-zinc-900 dark:text-zinc-100">
                                        <p>Lector Sala A: <span className="font-normal">{t.Lector_A || "—"}</span></p>
                                        <p>Lector Sala B: <span className="font-normal">{t.Lector_B || "—"}</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>
            )}

            {maestros.length > 0 && (
                <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-4 shadow-sm">
                    <EncabezadoSeccion icon={Users} titulo="Seamos Mejores Maestros" />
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
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 font-bold text-zinc-900 dark:text-zinc-100">
                                    <p>Sala A: <span className="font-normal">{m.Asignados_Sala_A || "—"}</span></p>
                                    <p>Sala B: <span className="font-normal">{m.Asignados_Sala_B || "—"}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {vida.length > 0 && (
                <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-4 shadow-sm">
                    <EncabezadoSeccion icon={Heart} titulo="Nuestra Vida Cristiana" />
                    {vida.map((v, i) => (
                        <div key={i} className="space-y-3.5">
                            <FilaDato
                                label="Cántico intermedio"
                                valor={v.Cantico_Intermedio ? `Canción ${v.Cantico_Intermedio}` : "—"}
                            />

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

                            <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                                <FilaDato
                                    label="Cántico Final y Oración"
                                    valor={v.Cantico_Final ? `Canción ${v.Cantico_Final} / ${v.Oracion_Final || "—"}` : "—"}
                                />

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
