"use client"

import { useEffect, useState } from "react"
import { Send } from "lucide-react"
import { LISTA_CONDUCTORES } from "@/src/hooks/datos"

const LETRAS_MANZANAS = ["A", "B", "C", "D", "E"]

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
    const [cuandoEmpezo, setCuandoEmpezo] = useState("")
    const [cuandoTermino, setCuandoTermino] = useState("")
    const [conductor, setConductor] = useState(conductorInicial)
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

    const toggleManzana = (letra: string) => {
        setManzanasSeleccionadas((prev) => {
            const existe = prev.includes(letra)
            const actualizadas = existe
                ? prev.filter((item) => item !== letra)
                : [...prev, letra]

            // Mantiene el orden alfabético A-B-C-D-E sin importar en qué orden se toquen
            return LETRAS_MANZANAS.filter((l) => actualizadas.includes(l))
        })
    }

    const manzanasTexto = manzanasSeleccionadas.join("-")

    const handleSubmitTerritorio = async (e: React.FormEvent) => {
        e.preventDefault()

        if (
            !numeroTerritorio.trim() ||
            !manzanasTexto ||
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
                    manzanas_terminadas: manzanasTexto,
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
            setManzanasSeleccionadas([])
            setCuandoEmpezo("")
            setCuandoTermino("")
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
                        Manzanas terminadas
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
                    Cuándo empezó
                </label>
                <input
                    type="date"
                    value={cuandoEmpezo}
                    onChange={(e) => setCuandoEmpezo(e.target.value)}
                    className="w-full max-w-full min-w-0 box-border px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base font-semibold focus:outline-none focus:border-indigo-600"
                />
            </div>

            <div className="space-y-1.5 min-w-0">
                <label className="block text-sm font-bold text-slate-700 dark:text-zinc-200">
                    Cuándo terminó
                </label>
                <input
                    type="date"
                    value={cuandoTermino}
                    onChange={(e) => setCuandoTermino(e.target.value)}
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
                    {LISTA_CONDUCTORES.map((nombre) => (
                        <option key={nombre} value={nombre}>
                            {nombre}
                        </option>
                    ))}
                    {conductor && !LISTA_CONDUCTORES.includes(conductor) && (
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
