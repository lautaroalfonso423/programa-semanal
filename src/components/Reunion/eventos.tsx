"use client"

import { useCongregacionRecursos } from "@/src/hooks/useCongregacionRecursos"
import { urlTablaDesdeId } from "@/src/lib/congregacionConfig"
import { Award, Bell, Calendar, CalendarDays, Clock, Info, Sparkles, Users } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

type FechasEventosItem = {
    Evento: string
    Fecha: string
    Horario?: string
    Informacion_Adicional?: string
}

const TABLA_EVENTOS = "Fechas_Eventos"

const getEventoIcon = (nombre: string) => {
    const key = (nombre || "").toLowerCase()
    if (key.includes("conmemoracion")) return <Sparkles className="w-5 h-5 text-amber-500" />
    if (key.includes("superintendente") || key.includes("siervos") || key.includes("ancianos") || key.includes("repre")) {
        return <Users className="w-5 h-5 text-indigo-500" />
    }
    if (key.includes("asamblea") || key.includes("escuela")) return <Award className="w-5 h-5 text-emerald-500" />
    if (key.includes("precursor")) return <CalendarDays className="w-5 h-5 text-blue-500" />
    return <Bell className="w-5 h-5 text-indigo-400" />
}

export default function FechasEventos() {
    const { recursos, cargando: cargandoRecursos, error: errorRecursos } = useCongregacionRecursos()

    const [eventos, setEventos] = useState<FechasEventosItem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const urlTabla = useMemo(
        () => urlTablaDesdeId(recursos.eventos?.valor, TABLA_EVENTOS),
        [recursos.eventos?.valor]
    )

    useEffect(() => {
        if (cargandoRecursos) return
        if (errorRecursos) {
            setError(errorRecursos)
            setLoading(false)
            return
        }
        if (!urlTabla) {
            setError("No hay tabla cargada para eventos.")
            setLoading(false)
            return
        }

        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(urlTabla)
                if (!res.ok) throw new Error("No se encontraron datos de eventos")
                const data: FechasEventosItem[] = await res.json()
                setEventos(Array.isArray(data) ? data.filter((item) => item.Fecha?.trim()) : [])
            } catch (err: any) {
                setError(err.message || "Error al cargar las fechas de eventos.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [urlTabla, cargandoRecursos, errorRecursos])

    if (loading || cargandoRecursos) {
        return <p className="text-sm text-slate-500 dark:text-zinc-400 py-12 text-center animate-pulse">Cargando fechas de eventos...</p>
    }

    if (error) {
        return <p className="max-w-md mx-auto mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center text-xs text-red-500 font-medium">{error}</p>
    }

    if (eventos.length === 0) {
        return <p className="text-center py-12 px-4 text-xs text-slate-500 dark:text-zinc-400">No hay fechas de eventos registradas en este momento.</p>
    }

    return (
        <div className="max-w-2xl mx-auto px-3 sm:px-6 py-6 space-y-6">
            <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 text-sm sm:text-sm font-semibold text-slate-800 dark:text-zinc-100 shadow-sm">
                    <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>Fechas de Eventos Especiales</span>
                </div>
            </div>

            <div className="space-y-4">
                {eventos.map((item, idx) => (
                    <div
                        key={idx}
                        className="rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200/80 dark:border-zinc-800/80 shadow-md p-4 sm:p-5 space-y-3 hover:border-indigo-500/40 transition-all"
                    >
                        <div className="flex items-start gap-3.5">
                            <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 shrink-0">
                                {getEventoIcon(item.Evento)}
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-zinc-100 leading-snug">
                                    {item.Evento}
                                </h3>
                                <span className="text-[11px] font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider">
                                    Evento Programado
                                </span>
                            </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 dark:border-zinc-800/80 space-y-2.5 text-xs sm:text-sm">
                            {item.Informacion_Adicional?.trim() && (
                                <p className="flex items-start gap-1.5 text-sm font-medium text-slate-600 dark:text-zinc-300">
                                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-500" />
                                    <span>{item.Informacion_Adicional}</span>
                                </p>
                            )}

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-black shadow-sm">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {item.Fecha}
                                </span>

                                {item.Horario?.trim() && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold border border-indigo-500/20">
                                        <Clock className="w-3.5 h-3.5 shrink-0" />
                                        {item.Horario} hs.
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
