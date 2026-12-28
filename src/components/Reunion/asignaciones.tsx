"use client"

import { Datos_User_Session } from "@/src/hooks/datos";
import { useCongregacionRecursos } from "@/src/hooks/useCongregacionRecursos"
import {
    obtenerUsuariosSession,
    urlTablaDesdeId,
} from "@/src/lib/congregacionConfig"
import { Calendar, Mic, Search, Sparkles, UserCheck, Video } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

type AsignacionItem = {
    Mes: string
    Dia: string
    Fecha: string
    "Acom. Puerta": string
    "Acom. Estacionamiento": string
    "Acom. Auditorio": string
    Audio: string
    Video: string
    Plataforma: string
    "Micro. 1": string
    "Micro. 2": string
    Limpieza: string
    Grupo: string
}

const TABLA_ASIGNACIONES = "Asignaciones"
const DIAS_ORDEN = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"]

const normalizarDia = (dia?: string) =>
    (dia || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase()

function parsearFechaTexto(fechaStr?: string): Date | null {
    if (!fechaStr) return null
    const limpio = fechaStr.trim()

    const matchSlash = limpio.match(/^(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?$/)
    if (matchSlash) {
        const dia = Number(matchSlash[1])
        const mes = Number(matchSlash[2]) - 1
        const anioRaw = matchSlash[3] ? Number(matchSlash[3]) : new Date().getFullYear()
        const anio = anioRaw < 100 ? 2000 + anioRaw : anioRaw
        const d = new Date(anio, mes, dia)
        if (!Number.isNaN(d.getTime())) return d
    }

    const parsed = new Date(limpio)
    return Number.isNaN(parsed.getTime()) ? null : parsed
}

export default function Asignaciones() {
    const { recursos, cargando: cargandoRecursos, error: errorRecursos } = useCongregacionRecursos()

    const [asignaciones, setAsignaciones] = useState<AsignacionItem[]>([])
    const [nombresReunion, setNombresReunion] = useState<string[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [vista, setVista] = useState<"actual" | "all">("actual")
    const [filtroPersona, setFiltroPersona] = useState("")

    const urlTabla = useMemo(
        () => urlTablaDesdeId(recursos.asignaciones?.valor, TABLA_ASIGNACIONES),
        [recursos.asignaciones?.valor]
    )

    useEffect(() => {
        const raw = localStorage.getItem("usuarioValidado")
        if (!raw) return

        try {
            const { congregacion } = JSON.parse(raw) as { congregacion?: string }
            if (!congregacion) return

            obtenerUsuariosSession(congregacion)
                .then((usuarios) => {
                    const filtrados = Array.from(
                        new Set(
                            usuarios
                                .filter(
                                    (u) =>
                                        u.estado === Datos_User_Session.aprobado &&
                                        (u.participa_en === Datos_User_Session.todo ||
                                            u.participa_en === Datos_User_Session.reunion)
                                )
                                .map((u) => u.nombre)
                        )
                    )
                    setNombresReunion(filtrados)
                })
                .catch(() => {})
        } catch {}
    }, [])

    useEffect(() => {
        if (cargandoRecursos) return

        if (errorRecursos) {
            setError(errorRecursos)
            setLoading(false)
            return
        }

        if (!urlTabla) {
            setError("No hay tabla cargada para asignaciones.")
            setLoading(false)
            return
        }

        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(urlTabla)
                if (!res.ok) throw new Error("No se encontraron datos")

                const data: AsignacionItem[] = await res.json()
                setAsignaciones(
                    (Array.isArray(data) ? data : []).filter(
                        (item) => item.Mes?.trim() && item.Fecha?.trim()
                    )
                )
            } catch (err: any) {
                setError(err.message || "Error al cargar las asignaciones.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [urlTabla, cargandoRecursos, errorRecursos])

    const itemsVisibles = useMemo(() => {
        let base = asignaciones

        if (vista === "actual") {
            const hoy = new Date()
            const hoyDiaNombre = DIAS_ORDEN[hoy.getDay()]
            const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())

            const coincidenciasHoy = base.filter(
                (item) => normalizarDia(item.Dia) === hoyDiaNombre
            )

            if (coincidenciasHoy.length > 0) {
                const futurasOHoy = coincidenciasHoy.filter((item) => {
                    const f = parsearFechaTexto(item.Fecha)
                    return !f || f >= inicioHoy
                })
                base = futurasOHoy.length > 0 ? futurasOHoy.slice(0, 1) : coincidenciasHoy.slice(-1)
            } else {
                const conFecha = base
                    .map((item) => ({ item, fechaObj: parsearFechaTexto(item.Fecha) }))
                    .filter((x) => x.fechaObj !== null)
                    .sort((a, b) => a.fechaObj!.getTime() - b.fechaObj!.getTime())

                const siguiente = conFecha.find((x) => x.fechaObj! >= inicioHoy)
                base = siguiente ? [siguiente.item] : base.slice(0, 1)
            }
        }

        if (filtroPersona.trim()) {
            const query = filtroPersona.toLowerCase().trim()
            base = base.filter((item) => {
                const campos = [
                    item["Acom. Puerta"],
                    item["Acom. Estacionamiento"],
                    item["Acom. Auditorio"],
                    item.Audio,
                    item.Video,
                    item.Plataforma,
                    item["Micro. 1"],
                    item["Micro. 2"],
                    item.Limpieza,
                ]
                return campos.some((val) => val && val.toLowerCase().includes(query))
            })
        }

        return base
    }, [asignaciones, vista, filtroPersona])

    const asignacionesPorMes = useMemo(() => {
        return itemsVisibles.reduce((acc, item) => {
            const mes = item.Mes.trim()
            if (!acc[mes]) acc[mes] = []
            acc[mes].push(item)
            return acc
        }, {} as Record<string, AsignacionItem[]>)
    }, [itemsVisibles])

    if (loading || cargandoRecursos) {
        return (
            <p className="text-ls sm:text-base text-slate-500 dark:text-zinc-400 py-12 text-center animate-pulse">
                Cargando las Asignaciones...
            </p>
        )
    }

    if (error) {
        return (
            <div className="max-w-md mx-auto mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
                <p className="text-ls sm:text-base text-red-500 font-medium">{error}</p>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto px-3 sm:px-6 py-6 space-y-6 text-ls sm:text-base">
            <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 text-sm sm:text-sm font-semibold text-slate-800 dark:text-zinc-100 shadow-sm backdrop-blur-sm">
                    <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>Programa de Asignaciones</span>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-900/80 border border-slate-200/80 dark:border-zinc-800 p-4 rounded-2xl shadow-md space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-zinc-800">
                    <button
                        type="button"
                        onClick={() => setVista("actual")}
                        className={`py-2.5 px-3 rounded-lg text-ls sm:text-base font-bold transition-all cursor-pointer ${vista === "actual"
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "text-slate-600 dark:text-zinc-300 hover:text-slate-900"
                            }`}
                    >
                        Actual
                    </button>
                    <button
                        type="button"
                        onClick={() => setVista("all")}
                        className={`py-2.5 px-3 rounded-lg text-ls sm:text-base font-bold transition-all cursor-pointer ${vista === "all"
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "text-slate-600 dark:text-zinc-300 hover:text-slate-900"
                            }`}
                    >
                        Todo
                    </button>
                </div>

                <div>
                    <label className="block text-sm sm:text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mb-1.5 text-center">
                        Buscar por Nombre
                    </label>
                    <div className="relative flex items-center">
                        <Search className="w-5 h-5 text-slate-400 dark:text-zinc-500 absolute left-3 pointer-events-none" />
                        <input
                            type="text"
                            list="lista-hermanos"
                            placeholder="Escribe o selecciona un nombre..."
                            value={filtroPersona}
                            onChange={(e) => setFiltroPersona(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 border border-slate-300 dark:border-zinc-700 rounded-xl text-ls sm:text-base py-2.5 pl-10 pr-9 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center"
                        />
                        {filtroPersona && (
                            <button
                                type="button"
                                onClick={() => setFiltroPersona("")}
                                className="absolute right-3 text-ls sm:text-base font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                                ✕
                            </button>
                        )}
                        <datalist id="lista-hermanos">
                            {nombresReunion.map((nombre) => (
                                <option key={nombre} value={nombre} />
                            ))}
                        </datalist>
                    </div>
                </div>
            </div>

            {Object.keys(asignacionesPorMes).length === 0 ? (
                <div className="text-center py-8 bg-slate-50 dark:bg-zinc-900/40 rounded-2xl border border-dashed border-slate-300 dark:border-zinc-800">
                    <p className="text-ls sm:text-base text-slate-500 dark:text-zinc-400">
                        No hay asignaciones para mostrar.
                    </p>
                </div>
            ) : (
                Object.entries(asignacionesPorMes).map(([mes, items]) => (
                    <div key={mes} className="space-y-4">
                        <div className="flex items-center gap-3 pt-2">
                            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 uppercase tracking-wider">
                                {mes}
                            </h2>
                            <div className="flex-1 h-px bg-slate-200 dark:bg-zinc-800" />
                        </div>

                        <div className="space-y-4">
                            {items.map((element, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200/80 dark:border-zinc-800/80 shadow-md overflow-hidden"
                                >
                                    <div className="flex items-center justify-between px-4 py-3.5 bg-indigo-500/10 border-b border-slate-200/60 dark:border-zinc-800">
                                        <span className="text-lg sm:text-xl font-black text-indigo-950 dark:text-indigo-200">
                                            {element.Fecha}
                                        </span>
                                        <span className="text-ls sm:text-base font-bold px-3.5 py-1 rounded-full bg-indigo-600 text-white">
                                            {element.Dia}
                                        </span>
                                    </div>

                                    <div className="p-4 sm:p-5 space-y-4 text-ls sm:text-base">
                                        <div className="space-y-1.5">
                                            <span className="text-ls sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                                                <UserCheck className="w-4 h-4" /> Acomodadores
                                            </span>
                                            <div className="pl-5 space-y-1 text-slate-700 dark:text-zinc-300">
                                                <p><span className="text-slate-400">Puerta:</span> <strong>{element["Acom. Puerta"] || "—"}</strong></p>
                                                <p><span className="text-slate-400">Estacionamiento:</span> <strong>{element["Acom. Estacionamiento"] || "—"}</strong></p>
                                                <p><span className="text-slate-400">Auditorio:</span> <strong>{element["Acom. Auditorio"] || "—"}</strong></p>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-zinc-800/60">
                                            <span className="text-ls sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                                                <Video className="w-4 h-4" /> Audio y Video
                                            </span>
                                            <div className="pl-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-slate-700 dark:text-zinc-300">
                                                <p><span className="text-slate-400">Audio:</span> <strong>{element.Audio || "—"}</strong></p>
                                                <p><span className="text-slate-400">Video:</span> <strong>{element.Video || "—"}</strong></p>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-zinc-800/60">
                                            <span className="text-ls sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                                                <Mic className="w-4 h-4" /> Plataforma y Micrófonos
                                            </span>
                                            <div className="pl-5 space-y-1 text-slate-700 dark:text-zinc-300">
                                                <p><span className="text-slate-400">Plataforma:</span> <strong>{element.Plataforma || "—"}</strong></p>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                                                    <p><span className="text-slate-400">Micrófono 1:</span> <strong>{element["Micro. 1"] || "—"}</strong></p>
                                                    <p><span className="text-slate-400">Micrófono 2:</span> <strong>{element["Micro. 2"] || "—"}</strong></p>
                                                </div>
                                            </div>
                                        </div>

                                        {element.Limpieza?.trim() && (
                                            <div className="pt-3 border-t border-slate-100 dark:border-zinc-800/60 flex items-center justify-between gap-2 text-ls sm:text-base">
                                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                                    Limpieza: {element.Limpieza}
                                                </span>
                                                {element.Grupo && (
                                                    <span className="font-bold text-indigo-600 dark:text-indigo-400">
                                                        Grupo: {element.Grupo}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    )
}