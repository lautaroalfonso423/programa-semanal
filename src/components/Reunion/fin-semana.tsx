"use client"

import { useEffect, useMemo, useState } from "react"
import { BookOpen, Mic2 } from "lucide-react"
import { useCongregacionRecursos } from "@/src/hooks/useCongregacionRecursos"
import { urlTablaDesdeId } from "@/src/lib/congregacionConfig"
import { SelectorFechaActiva } from "./SelectorFecha"
import {
    Atalaya,
    ControlAtalaya,
    EncabezadoSeccion,
    FilaResumen,
} from "./Components/finDeSemana"

const TABLA_CONTROL = "Tabla_Principal"
const TABLA_ATALAYA = "Tabla_Atalaya"

const normalizarFecha = (fecha: string) => {
    if (!fecha) return ""
    return fecha
        .trim()
        .split("/")
        .map((parte) => parseInt(parte, 10).toString())
        .join("/")
}

export default function FinDeSemana() {
    const {
        recursos,
        cargando: cargandoRecursos,
        error: errorRecursos,
    } = useCongregacionRecursos()

    const [fechasActivas, setFechasActivas] = useState<string[]>([])
    const [fechaSeleccionada, setFechaSeleccionada] = useState("")
    const [atalayaRows, setAtalayaRows] = useState<Atalaya[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const sheetId = recursos.reunion_fin_de_semana?.valor

    useEffect(() => {
        if (cargandoRecursos) return

        if (errorRecursos) {
            setError(errorRecursos)
            setLoading(false)
            return
        }

        if (!sheetId) {
            setError("No hay tabla cargada para reunion_fin_de_semana.")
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

                const [controlData, rowsData]: [ControlAtalaya[], Atalaya[]] = await Promise.all([
                    fetchTabla(TABLA_CONTROL),
                    fetchTabla(TABLA_ATALAYA),
                ])

                const activas = Array.from(
                    new Set(
                        (Array.isArray(controlData) ? controlData : [])
                            .filter(
                                (e) =>
                                    e.Permisos_Reunion_Fin_Semana?.trim() === "active" &&
                                    e.Domingo?.trim()
                            )
                            .map((e) => e.Domingo!.trim())
                    )
                )

                if (activas.length === 0) {
                    setError("No hay ninguna reunión de fin de semana activa en este momento.")
                    return
                }

                setFechasActivas(activas)
                setFechaSeleccionada(activas[0])
                setAtalayaRows(Array.isArray(rowsData) ? rowsData : [])
            } catch (err: any) {
                setError(err.message || "Error al cargar el programa de fin de semana.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [sheetId, cargandoRecursos, errorRecursos])

    const data = useMemo(() => {
        if (!fechaSeleccionada) return null
        const normalizada = normalizarFecha(fechaSeleccionada)
        return (
            atalayaRows.find((e) => normalizarFecha(e.Dia_Fin_Semana) === normalizada) ||
            null
        )
    }, [atalayaRows, fechaSeleccionada])

    if (loading || cargandoRecursos) {
        return (
            <p className="text-base text-zinc-400 animate-pulse py-12 text-center">
                Cargando la Reunión del Fin de Semana...
            </p>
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
                            <EncabezadoSeccion icon={Mic2} titulo="Discurso Público" />
                            <div className="flex justify-between items-center gap-2">
                                <p className="text-base font-black text-indigo-600 dark:text-indigo-400">
                                    {data.Titulo_Discurso || "—"}
                                </p>
                                <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-900 px-2.5 py-1 rounded-lg shrink-0">
                                    (30 mins.)
                                </span>
                            </div>
                            <div className="space-y-1.5 pt-1 font-extrabold text-zinc-900 dark:text-zinc-100">
                                <p>Orador: <span className="font-normal">{data.Discursante || "—"}</span></p>
                                <p>Congregación: <span className="font-normal">{data.Congregacion || "—"}</span></p>
                            </div>
                        </div>
                    </section>

                    <section className="w-full bg-white dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800 p-4 space-y-3.5 shadow-sm">
                        <FilaResumen
                            label="Cántico Intermedio"
                            valor={data.Cantico_intermedio ? `Canción ${data.Cantico_intermedio}` : "—"}
                        />

                        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2">
                            <EncabezadoSeccion icon={BookOpen} titulo="Estudio de la Atalaya" />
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

                        <div className="pt-2 space-y-1">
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
                                        {data.Grupo_Limpieza} {data.Encargado ? `| ${data.Encargado}` : ""}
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
