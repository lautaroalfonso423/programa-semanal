"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { LISTA_CONDUCTORES, LISTA_NOMBRES } from "@/src/hooks/datos";

const formatearManzanas = (valor: string) => {
    const letras = valor.toUpperCase().match(/[A-E]/g)
    return letras ? letras.join("-") : ""
}

export function FormularioTerritorios() {
    const [numeroTerritorio, setNumeroTerritorio] = useState("")
    const [manzanasTerminadas, setManzanasTerminadas] = useState("")
    const [cuandoEmpezo, setCuandoEmpezo] = useState("")
    const [cuandoTermino, setCuandoTermino] = useState("")
    const [conductor, setConductor] = useState("")
    const [enviando, setEnviando] = useState(false)
    const [mensajeEstado, setMensajeEstado] = useState<{
        tipo: "ok" | "error"
        texto: string
    } | null>(null)

    const handleSubmitTerritorio = async (e: React.FormEvent) => {
        e.preventDefault()

        if (
            !numeroTerritorio.trim() ||
            !manzanasTerminadas.trim() ||
            !cuandoEmpezo.trim() ||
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
                    manzanas_terminadas: manzanasTerminadas.trim(),
                    cuando_empezo: cuandoEmpezo.trim(),
                    cuando_termino: cuandoTermino.trim() ? cuandoTermino.trim() : null,
                    conductor: conductor.trim(),
                }),
            })

            const data = await res.json().catch(() => ({}))
            if (!res.ok) {
                throw new Error(data.error || "No se pudo guardar el registro.")
            }

            setNumeroTerritorio("")
            setManzanasTerminadas("")
            setCuandoEmpezo("")
            setCuandoTermino("")
            setConductor("")
            setMensajeEstado({
                tipo: "ok",
                texto: "Registro guardado correctamente.",
            })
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
            className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-4 shadow-sm"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                        Número de territorio
                    </label>
                    <input
                        type="number"
                        value={numeroTerritorio}
                        onChange={(e) => setNumeroTerritorio(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                        Manzanas terminadas
                    </label>
                    <input
                        type="text"
                        value={manzanasTerminadas}
                        onChange={(e) => setManzanasTerminadas(formatearManzanas(e.target.value))}
                        placeholder="Ej: A-B-C"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold uppercase focus:outline-none focus:border-indigo-600"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                        Cuándo empezó
                    </label>
                    <input
                        type="date"
                        value={cuandoEmpezo}
                        onChange={(e) => setCuandoEmpezo(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                        Cuándo terminó
                    </label>
                    <input
                        type="date"
                        value={cuandoTermino}
                        onChange={(e) => setCuandoTermino(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                    />
                </div>
            </div>

            <div className="space-y-1.5">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    Conductor
                </label>
                <select
                    value={conductor}
                    onChange={(e) => setConductor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                >
                    <option value="">Selecciona un conductor</option>
                    {LISTA_CONDUCTORES.map((nombre) => (
                        <option key={nombre} value={nombre}>
                            {nombre}
                        </option>
                    ))}
                </select>
            </div>

            {mensajeEstado && (
                <p
                    className={`text-sm font-bold ${
                        mensajeEstado.tipo === "ok"
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-red-500"
                    }`}
                >
                    {mensajeEstado.texto}
                </p>
            )}

            {mensajeEstado && (
                <p
                    className={`text-sm font-bold ${
                        mensajeEstado.tipo === "ok"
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
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-base font-black flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
                <Send className="w-4 h-4" />
                <span>{enviando ? "Enviando..." : "Guardar"}</span>
            </button>
        </form>
    )
}