"use client"

import { Calendar, MapPin, ShoppingBag, Sun, Sunset } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

type ItemCarrito = {
    Semana: string
    Dia: string
    Fecha: string
    Horario_Mañana: string
    Horario_Tarde: string
    "Carrito 1 Maña."?: string
    "Carrito 2 Maña."?: string
    "Carrito 3 Maña."?: string
    "Carrito 1 Tarde"?: string
    "Carrito 2 Tarde"?: string
    "Carrito 3 Tarde"?: string
    "Carrito 1 Mañana"?: string
    "Carrito 1 Tarde_Vile."?: string
}

type TurnoCarrito = {
    etiqueta: string
    valor: string
}

function GrillaCarritos({
    turnos,
    estiloCard,
}: {
    turnos: TurnoCarrito[]
    estiloCard: string
}) {
    const activos = turnos.filter((t) => Boolean(t.valor?.trim()))
    if (activos.length === 0) return null

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {activos.map((turno) => (
                <div key={turno.etiqueta} className={`p-3 rounded-xl border ${estiloCard}`}>
                    <span className="text-[11px] font-bold uppercase block opacity-80">
                        {turno.etiqueta}
                    </span>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {turno.valor}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default function Carritos() {
    const [carritos, setCarritos] = useState<ItemCarrito[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [filtroSemana, setFiltroSemana] = useState<string>("")

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(
                    "https://opensheet.elk.sh/122SwD53EyAELMR6x-dD86eRVIW4Uva-9W8yOtpred9k/Carritos"
                )
                if (!res.ok) throw new Error("No se encontraron datos")

                const data: ItemCarrito[] = await res.json()
                const filtradas = data.filter(
                    (item) => item.Semana?.trim() && item.Dia?.trim()
                )

                setCarritos(filtradas)
            } catch (err: any) {
                setError(err.message || "Error al cargar los datos de carritos.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [])

    const semanasDisponibles = useMemo(
        () => Array.from(new Set(carritos.map((c) => c.Semana.trim()))),
        [carritos]
    )

    const diasDeSemanaSeleccionada = useMemo(() => {
        if (!filtroSemana) return []
        return carritos.filter((item) => item.Semana.trim() === filtroSemana)
    }, [carritos, filtroSemana])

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
                {semanasDisponibles.map((sem, index) => {
                    const activa = filtroSemana === sem
                    const etiquetaCorta = `S${index + 1}`

                    return (
                        <button
                            key={sem}
                            type="button"
                            title={sem}
                            aria-label={sem}
                            onClick={() => setFiltroSemana(activa ? "" : sem)}
                            className={`w-12 h-12 sm:w-11 sm:h-11 shrink-0 flex items-center justify-center rounded-full text-ls sm:text-sm font-bold border transition-all cursor-pointer select-none ${
                                activa
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-105"
                                    : "bg-white dark:bg-[#182030] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-500/50"
                            }`}
                        >
                            {etiquetaCorta}
                        </button>
                    )
                })}
            </div>

            {/* Contenido solo cuando hay una semana seleccionada */}
            {filtroSemana && (
                <div className="space-y-6">
                    <div className="border-b-2 border-indigo-500/30 pb-2">
                        <h2 className="text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            {filtroSemana}
                        </h2>
                    </div>

                    {diasDeSemanaSeleccionada.length === 0 ? (
                        <div className="p-8 text-center bg-slate-50 dark:bg-[#182030]/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
                            <p className="text-base text-slate-500 dark:text-slate-400">
                                No hay turnos registrados para esta semana.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {diasDeSemanaSeleccionada.map((element, idx) => {
                                const mananaBarranqueras: TurnoCarrito[] = [
                                    { etiqueta: "Carrito 1", valor: element["Carrito 1 Maña."] || "" },
                                    { etiqueta: "Carrito 2", valor: element["Carrito 2 Maña."] || "" },
                                    { etiqueta: "Carrito 3", valor: element["Carrito 3 Maña."] || "" },
                                ]

                                const tardeBarranqueras: TurnoCarrito[] = [
                                    { etiqueta: "Carrito 1", valor: element["Carrito 1 Tarde"] || "" },
                                    { etiqueta: "Carrito 2", valor: element["Carrito 2 Tarde"] || "" },
                                    { etiqueta: "Carrito 3", valor: element["Carrito 3 Tarde"] || "" },
                                ]

                                const tieneBarranqueras =
                                    mananaBarranqueras.some((t) => t.valor.trim()) ||
                                    tardeBarranqueras.some((t) => t.valor.trim())

                                const vilelasManana = element["Carrito 1 Mañana"]?.trim() || ""
                                const vilelasTarde = element["Carrito 1 Tarde_Vile."]?.trim() || ""
                                const tieneVilelas = Boolean(vilelasManana || vilelasTarde)

                                return (
                                    <div
                                        key={idx}
                                        className="rounded-2xl bg-white dark:bg-[#182030]/60 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm"
                                    >
                                        <div className="flex items-center justify-between px-5 py-3.5 bg-indigo-500/10 border-b border-indigo-500/20">
                                            <span className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 uppercase">
                                                {element.Dia}
                                            </span>
                                            {element.Fecha && (
                                                <span className="text-sm sm:text-base font-bold px-3 py-1 rounded-full bg-indigo-600 text-white shadow-sm">
                                                    {element.Fecha}
                                                </span>
                                            )}
                                        </div>

                                        <div className="p-4 sm:p-5 space-y-6">
                                            {/* BARRANQUERAS */}
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2 pb-1.5 border-b font-bold text-base uppercase">
                                                    <MapPin className="w-4 h-4" />
                                                    <span>Barranqueras (PLAZA DE LA INTEGRACIÓN &quot;REGIMIENTO&quot;)</span>
                                                </div>

                                                {!tieneBarranqueras ? (
                                                    <p className="text-xs sm:text-sm text-slate-400 dark:text-zinc-500 italic pl-2">
                                                        Sin asignaciones programadas.
                                                    </p>
                                                ) : (
                                                    <div className="space-y-4">
                                                        {mananaBarranqueras.some((t) => t.valor.trim()) && (
                                                            <div className="space-y-2">
                                                                <span className="text-sm font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider flex items-center gap-1">
                                                                    <Sun className="w-3.5 h-3.5" />
                                                                    Mañana {element.Horario_Mañana}
                                                                </span>
                                                                <GrillaCarritos
                                                                    turnos={mananaBarranqueras}
                                                                    estiloCard="bg-amber-500/5 dark:bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300"
                                                                />
                                                            </div>
                                                        )}

                                                        {tardeBarranqueras.some((t) => t.valor.trim()) && (
                                                            <div className="space-y-2">
                                                                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                                                                    <Sunset className="w-3.5 h-3.5" />
                                                                    Tarde {element.Horario_Tarde}
                                                                </span>
                                                                <GrillaCarritos
                                                                    turnos={tardeBarranqueras}
                                                                    estiloCard="bg-indigo-500/5 dark:bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-300"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            {/* VILELAS */}
                                            <div className="space-y-4 pt-2 border-slate-100 dark:border-slate-800">
                                                <div className="flex items-center gap-2 pb-1.5 border-b font-bold text-base uppercase">
                                                    <MapPin className="w-4 h-4" />
                                                    <span>Vilelas</span>
                                                </div>

                                                {!tieneVilelas ? (
                                                    <p className="text-xs sm:text-sm text-slate-400 dark:text-zinc-500 italic pl-2">
                                                        Sin asignaciones programadas.
                                                    </p>
                                                ) : (
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                        {vilelasManana && (
                                                            <div className="space-y-1.5">
                                                                <span className="text-sm font-bold text-yellow-700 dark:text-yellow-300 uppercase flex items-center gap-1">
                                                                    <Sun className="w-3.5 h-3.5" />
                                                                    Mañana {element.Horario_Mañana}
                                                                </span>
                                                                <div className="p-3 rounded-xl bg-yellow-500/5 dark:bg-yellow-500/10 border border-yellow-500/20">
                                                                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                                                        {vilelasManana}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {vilelasTarde && (
                                                            <div className="space-y-1.5">
                                                                <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300 uppercase flex items-center gap-1">
                                                                    <Sunset className="w-3.5 h-3.5" />
                                                                    Tarde {element.Horario_Tarde}
                                                                </span>
                                                                <div className="p-3 rounded-xl bg-emerald-500/5 dark:bg-indigo-500/10 border border-indigo-500/20">
                                                                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                                                        {vilelasTarde}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}