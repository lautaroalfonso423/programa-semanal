"use client"

import { formatearFechaActual } from "@/src/lib/programaSalidas"
import { Calendar, MapPin, Moon, ShoppingBag, Sun, Sunset } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

type FilaCarrito = {
    Dia: string
    Fecha: string
    Horario_Mañana: string
    Horario_Tarde: string
    Horario_Noche: string
    Lugar: string
    Asignados: string
    Horario: string
    Numero_Carrito: string
}

type BloqueLugar = {
    lugar: string
    horarioManana: string
    horarioTarde: string
    horarioNoche: string
    manana: { numero: string; asignados: string }[]
    tarde: { numero: string; asignados: string }[]
    noche: { numero: string; asignados: string }[]
}

type AsignacionAgrupada = {
    fecha: string
    lugares: BloqueLugar[]
}

const normalizarTexto = (valor?: string) =>
    (valor || "").replace(/\s+/g, " ").trim()

const normalizarDia = (dia?: string) => {
    const limpio = normalizarTexto(dia)
    if (!limpio) return ""
    return limpio.charAt(0).toUpperCase() + limpio.slice(1).toLowerCase()
}

export default function Carritos() {
    const [filas, setFilas] = useState<FilaCarrito[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [filtroDia, setFiltroDia] = useState<string>("")

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(
                    "https://opensheet.elk.sh/122SwD53EyAELMR6x-dD86eRVIW4Uva-9W8yOtpred9k/Carritos"
                )
                if (!res.ok) throw new Error("No se encontraron datos")

                const data: FilaCarrito[] = await res.json()
                const limpias = data
                    .map((item) => ({
                        Dia: normalizarDia(item.Dia),
                        Fecha: normalizarTexto(item.Fecha),
                        Horario_Mañana: normalizarTexto(item.Horario_Mañana),
                        Horario_Tarde: normalizarTexto(item.Horario_Tarde),
                        Horario_Noche: normalizarTexto(item.Horario_Noche),
                        Lugar: normalizarTexto(item.Lugar),
                        Asignados: normalizarTexto(item.Asignados),
                        Horario: normalizarTexto(item.Horario),
                        Numero_Carrito: normalizarTexto(item.Numero_Carrito),
                    }))
                    .filter(
                        (item) =>
                            Boolean(item.Dia) &&
                            Boolean(item.Lugar) &&
                            Boolean(item.Asignados)
                    )

                setFilas(limpias)
            } catch (err: any) {
                setError(err.message || "Error al cargar los datos de carritos.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [])

    const diasDisponibles = useMemo(
        () => Array.from(new Set(filas.map((f) => f.Dia))),
        [filas]
    )

    const gruposDelDia = useMemo<AsignacionAgrupada[]>(() => {
        if (!filtroDia) return []

        const mapaFechas = new Map<string, Map<string, BloqueLugar>>()

        for (const fila of filas) {
            if (fila.Dia !== filtroDia) continue

            const claveFecha = fila.Fecha || "Sin fecha"
            if (!mapaFechas.has(claveFecha)) {
                mapaFechas.set(claveFecha, new Map())
            }

            const mapaLugares = mapaFechas.get(claveFecha)!
            if (!mapaLugares.has(fila.Lugar)) {
                mapaLugares.set(fila.Lugar, {
                    lugar: fila.Lugar,
                    horarioManana: fila.Horario_Mañana,
                    horarioTarde: fila.Horario_Tarde,
                    horarioNoche: fila.Horario_Noche,
                    manana: [],
                    tarde: [],
                    noche: [],
                })
            }

            const bloque = mapaLugares.get(fila.Lugar)!
            const turno = fila.Horario.toLowerCase()
            const entrada = {
                numero: fila.Numero_Carrito || "Carrito",
                asignados: fila.Asignados,
            }

            if (turno.includes("noche")) {
                bloque.noche.push(entrada)
            } else if (turno.includes("tarde")) {
                bloque.tarde.push(entrada)
            } else {
                bloque.manana.push(entrada)
            }
        }

        return Array.from(mapaFechas.entries()).map(([fecha, mapaLugares]) => ({
            fecha: fecha === "Sin fecha" ? "" : fecha,
            lugares: Array.from(mapaLugares.values()),
        }))
    }, [filas, filtroDia])

    if (loading) {
        return (
            <p className="text-base text-slate-600 dark:text-slate-400 p-6 font-medium text-center animate-pulse">
                Cargando programa de Carritos...
            </p>
        )
    }

    if (error) {
        return (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center max-w-md mx-auto my-4">
                <p className="text-base text-red-500 font-medium">{error}</p>
            </div>
        )
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto px-2 sm:px-4 py-4">
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-[#182030] border border-slate-200 dark:border-slate-800 text-base font-semibold text-slate-800 dark:text-slate-100 shadow-sm">
                <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Predicación con Carritos</span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {diasDisponibles.map((dia) => {
                    const activo = filtroDia === dia
                    const etiquetaCorta = dia.slice(0, 3)

                    return (
                        <button
                            key={dia}
                            type="button"
                            title={dia}
                            aria-label={dia}
                            onClick={() => setFiltroDia(activo ? "" : dia)}
                            className={`w-11 h-11 shrink-0 flex items-center justify-center rounded-full text-sm font-bold border transition-all cursor-pointer select-none ${
                                activo
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-105"
                                    : "bg-white dark:bg-[#182030] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-500/50"
                            }`}
                        >
                            {etiquetaCorta}
                        </button>
                    )
                })}
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-[#182030] border border-slate-200 dark:border-slate-800 text-base font-semibold text-slate-800 dark:text-slate-100 shadow-sm">
                <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{formatearFechaActual()}</span>
            </div>

            {filtroDia && (
                <div className="space-y-6">
                    <div className="border-b-2 border-indigo-500/30 pb-2">
                        <h2 className="text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            {filtroDia}
                        </h2>
                    </div>

                    {gruposDelDia.map((grupo, gIdx) => (
                        <div
                            key={`${filtroDia}-${grupo.fecha || gIdx}`}
                            className="rounded-2xl bg-white dark:bg-[#182030]/60 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm"
                        >
                            <div className="flex items-center justify-between px-5 py-3.5 bg-indigo-500/10 border-b border-indigo-500/20">
                                <span className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 uppercase">
                                    {filtroDia}
                                </span>
                                {grupo.fecha && (
                                    <span className="text-sm sm:text-base font-bold px-3 py-1 rounded-full bg-indigo-600 text-white shadow-sm">
                                        {grupo.fecha}
                                    </span>
                                )}
                            </div>

                            <div className="p-4 sm:p-5 space-y-6">
                                {grupo.lugares.map((bloque) => (
                                    <div key={bloque.lugar} className="space-y-4">
                                        <div className="flex items-center gap-2 pb-1.5 border-b font-bold text-base uppercase">
                                            <MapPin className="w-4 h-4 shrink-0" />
                                            <span>{bloque.lugar}</span>
                                        </div>

                                        {bloque.manana.length > 0 && (
                                            <div className="space-y-2">
                                                <span className="text-sm font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1">
                                                    <Sun className="w-3.5 h-3.5" />
                                                    Mañana {bloque.horarioManana}
                                                </span>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                    {bloque.manana.map((item, idx) => (
                                                        <div
                                                            key={`${bloque.lugar}-m-${idx}`}
                                                            className="p-3 rounded-xl border bg-amber-500/5 dark:bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300"
                                                        >
                                                            <span className="text-[11px] font-bold uppercase block opacity-80">
                                                                {item.numero}
                                                            </span>
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                                                {item.asignados}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {bloque.tarde.length > 0 && (
                                            <div className="space-y-2">
                                                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                                                    <Sunset className="w-3.5 h-3.5" />
                                                    Tarde {bloque.horarioTarde}
                                                </span>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                    {bloque.tarde.map((item, idx) => (
                                                        <div
                                                            key={`${bloque.lugar}-t-${idx}`}
                                                            className="p-3 rounded-xl border bg-indigo-500/5 dark:bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                                                        >
                                                            <span className="text-[11px] font-bold uppercase block opacity-80">
                                                                {item.numero}
                                                            </span>
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                                                {item.asignados}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {bloque.noche.length > 0 && (
                                            <div className="space-y-2">
                                                <span className="text-sm font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider flex items-center gap-1">
                                                    <Moon className="w-3.5 h-3.5" />
                                                    Noche {bloque.horarioNoche}
                                                </span>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                                    {bloque.noche.map((item, idx) => (
                                                        <div
                                                            key={`${bloque.lugar}-n-${idx}`}
                                                            className="p-3 rounded-xl border bg-violet-500/5 dark:bg-violet-500/10 border-violet-500/20 text-violet-700 dark:text-violet-300"
                                                        >
                                                            <span className="text-[11px] font-bold uppercase block opacity-80">
                                                                {item.numero}
                                                            </span>
                                                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                                                {item.asignados}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}