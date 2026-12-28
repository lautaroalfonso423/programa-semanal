"use client"

import { useEffect, useState } from "react"
import { Send } from "lucide-react"
import {
    obtenerUsuariosSession,
} from "@/src/lib/congregacionConfig"
import { Datos_User_Session } from "../hooks/datos";

const LETRAS_MANZANAS = ["A", "B", "C", "D", "E"]
const ESTADOS_TERRITORIO = ["Completado", "No completado"]

interface FormularioTerritoriosProps {
    territorioInicial?: string
    conductorInicial?: string
    onSuccess?: () => void
}

export function FormularioTerritorios({
    territorioInicial = "",
    conductorInicial = "",
    onSuccess,
}: FormularioTerritoriosProps) {
    const [numeroTerritorio, setNumeroTerritorio] = useState(territorioInicial)
    const [manzanasSeleccionadas, setManzanasSeleccionadas] = useState<string[]>([])
    const [territorioCompletado, setTerritorioCompletado] = useState("")
    const [porTerminarSeleccionadas, setPorTerminarSeleccionadas] = useState<string[]>([])
    const [fecha, setFecha] = useState("")
    const [conductor, setConductor] = useState(conductorInicial)
    const [conductores, setConductores] = useState<string[]>([])
    const [enviando, setEnviando] = useState(false)
    const [mensajeEstado, setMensajeEstado] = useState<{
        tipo: "ok" | "error"
        texto: string
    } | null>(null)

    useEffect(() => {
        setNumeroTerritorio(territorioInicial || "")
        setConductor(conductorInicial || "")
        setMensajeEstado(null)
    }, [territorioInicial, conductorInicial])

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
                                            u.participa_en === Datos_User_Session.salida)
                                )
                                .map((u) => u.nombre)
                        )
                    )
                    setConductores(filtrados)
                })
                .catch(() => {})
        } catch {}
    }, [])

    const toggleManzana = (letra: string) => {
        setManzanasSeleccionadas((prev) => {
            const actualizadas = prev.includes(letra)
                ? prev.filter((item) => item !== letra)
                : [...prev, letra]

            return LETRAS_MANZANAS.filter((l) => actualizadas.includes(l))
        })
    }

    const togglePorTerminar = (letra: string) => {
        setPorTerminarSeleccionadas((prev) => {
            const actualizadas = prev.includes(letra)
                ? prev.filter((item) => item !== letra)
                : [...prev, letra]

            return LETRAS_MANZANAS.filter((l) => actualizadas.includes(l))
        })
    }

    const handleSeleccionarEstado = (opcion: string) => {
        setTerritorioCompletado(opcion)
        if (opcion === "Completado") {
            setPorTerminarSeleccionadas([])
        }
    }

    const manzanasTexto = manzanasSeleccionadas.join("-")
    const porTerminarTexto = porTerminarSeleccionadas.join("-")
    const esNoCompletado = territorioCompletado === "No completado"

    const handleSubmitTerritorio = async (e: React.FormEvent) => {
        e.preventDefault()

        if (
            !numeroTerritorio.trim() ||
            !manzanasTexto ||
            !territorioCompletado.trim() ||
            (esNoCompletado && !porTerminarTexto) ||
            !fecha.trim() ||
            !conductor.trim()
        ) {
            setMensajeEstado({
                tipo: "error",
                texto: "Completa todos los campos del formulario.",
            })
            return
        }

        try {
            setEnviando(true)
            setMensajeEstado(null)

            const res = await fetch("/api/territorios", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    spreadsheetId: "122SwD53EyAELMR6x-dD86eRVIW4Uva-9W8yOtpred9k",
                    numero_territorio: numeroTerritorio.trim(),
                    manzanas_terminadas: manzanasTexto,
                    territorio_completado: territorioCompletado.trim(),
                    por_terminar: esNoCompletado ? porTerminarTexto : null,
                    fecha: fecha.trim(),
                    conductor: conductor.trim(),
                }),
            })

            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                throw new Error(data.error || "No se pudo guardar el registro.")
            }

            setNumeroTerritorio("")
            setManzanasSeleccionadas([])
            setTerritorioCompletado("")
            setPorTerminarSeleccionadas([])
            setFecha("")
            setConductor("")
            setMensajeEstado({
                tipo: "ok",
                texto: "Registro guardado correctamente.",
            })

            onSuccess?.()
        } catch (err: any) {
            setMensajeEstado({
                tipo: "error",
                texto: err.message || "Error al enviar los datos.",
            })
        } finally {
            setEnviando(false)
        }
    }

    return (
        <form
            onSubmit={handleSubmitTerritorio}
            className="w-full max-w-full min-w-0 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4 shadow-sm overflow-x-hidden"
        >
            <div className="space-y-1.5 min-w-0">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    Número de territorio
                </label>
                <input
                    type="text"
                    value={numeroTerritorio}
                    onChange={(e) => setNumeroTerritorio(e.target.value)}
                    className="w-full max-w-full min-w-0 box-border px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                />
            </div>

            <div className="space-y-1.5 min-w-0">
                <div className="flex items-center justify-between">
                    <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                        Manzanas hechas
                    </label>
                    {manzanasTexto && (
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                            {manzanasTexto}
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-5 gap-2">
                    {LETRAS_MANZANAS.map((letra) => {
                        const activa = manzanasSeleccionadas.includes(letra)
                        return (
                            <button
                                key={letra}
                                type="button"
                                onClick={() => toggleManzana(letra)}
                                aria-pressed={activa}
                                className={`py-2.5 rounded-xl border text-base font-bold transition-colors cursor-pointer ${activa
                                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                                    : "bg-slate-50 dark:bg-zinc-800/70 border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:border-indigo-500"
                                    }`}
                            >
                                {letra}
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="space-y-1.5 min-w-0">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    ¿Se completó el territorio?
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {ESTADOS_TERRITORIO.map((opcion) => {
                        const seleccionado = territorioCompletado === opcion
                        const esCompletado = opcion === "Completado"

                        return (
                            <button
                                key={opcion}
                                type="button"
                                onClick={() => handleSeleccionarEstado(opcion)}
                                aria-pressed={seleccionado}
                                className={`py-2.5 px-3 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${seleccionado
                                    ? esCompletado
                                        ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                                        : "bg-amber-600 border-amber-600 text-white shadow-sm"
                                    : "bg-slate-50 dark:bg-zinc-800/70 border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:border-indigo-500"
                                    }`}
                            >
                                {opcion}
                            </button>
                        )
                    })}
                </div>
            </div>

            {esNoCompletado && (
                <div className="space-y-1.5 min-w-0 p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50">
                    <div className="flex items-center justify-between">
                        <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                            Manzanas por terminar
                        </label>
                        {porTerminarTexto && (
                            <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                                {porTerminarTexto}
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-5 gap-2">
                        {LETRAS_MANZANAS.map((letra) => {
                            const activa = porTerminarSeleccionadas.includes(letra)
                            return (
                                <button
                                    key={letra}
                                    type="button"
                                    onClick={() => togglePorTerminar(letra)}
                                    aria-pressed={activa}
                                    className={`py-2.5 rounded-xl border text-base font-bold transition-colors cursor-pointer ${activa
                                        ? "bg-amber-600 border-amber-600 text-white shadow-sm"
                                        : "bg-white dark:bg-zinc-800/70 border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:border-amber-500"
                                        }`}
                                >
                                    {letra}
                                </button>
                            )
                        })}
                    </div>
                </div>
            )}

            <div className="space-y-1.5 min-w-0">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    Fecha
                </label>
                <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full max-w-full min-w-0 box-border px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                />
            </div>

            <div className="space-y-1.5 min-w-0">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    Conductor
                </label>
                <select
                    value={conductor}
                    onChange={(e) => setConductor(e.target.value)}
                    className="w-full max-w-full min-w-0 box-border px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                >
                    <option value="">Selecciona un conductor</option>
                    {conductores.map((nombre) => (
                        <option key={nombre} value={nombre}>
                            {nombre}
                        </option>
                    ))}
                    {conductor && !conductores.includes(conductor) && (
                        <option value={conductor}>{conductor}</option>
                    )}
                </select>
            </div>

            {mensajeEstado && (
                <p
                    className={`text-sm font-bold break-words ${mensajeEstado.tipo === "ok"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-500"
                        }`}
                >
                    {mensajeEstado.texto}
                </p>
            )}

            <button
                type="submit"
                disabled={enviando}
                className="w-full max-w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-base font-black flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
                <Send className="w-4 h-4 shrink-0" />
                <span>{enviando ? "Enviando..." : "Guardar"}</span>
            </button>
        </form>
    )
}