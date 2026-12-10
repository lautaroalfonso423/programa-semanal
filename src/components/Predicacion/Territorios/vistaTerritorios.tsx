"use client"

import { useState } from "react"
import { CheckCircle2, KeyRound, MapPinned } from "lucide-react"
import { FormularioTerritorios } from "./formularioTerritorio"

const CODIGOS_AUTORIZADOS = new Set([
    "K34Y-DBWN-XXPJ",
])

const normalizarCodigo = (codigo: string) =>
    codigo
        .replace(/\s+/g, "")
        .trim()
        .toUpperCase()

export function Territorios() {
    const [codigoInput, setCodigoInput] = useState("")
    const [codigoValidado, setCodigoValidado] = useState<string | null>(null)
    const [errorAcceso, setErrorAcceso] = useState<string | null>(null)

    const handleIngresar = (e: React.FormEvent) => {
        e.preventDefault()
        const limpio = normalizarCodigo(codigoInput)

        if (!CODIGOS_AUTORIZADOS.has(limpio)) {
            setErrorAcceso("Ese código no es válido.")
            return
        }

        setErrorAcceso(null)
        setCodigoValidado(limpio)
    }

    return (
        <div className="w-full max-w-2xl min-w-0 mx-auto px-3 sm:px-4 py-6 space-y-6 overflow-x-hidden">
            <div className="w-full max-w-full min-w-0 p-4 sm:p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-3">
                <MapPinned className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-base font-bold text-slate-800 dark:text-slate-100 leading-relaxed break-words min-w-0">
                    Esta sección se podrán cargar los territorios y manzanas completados.
                </p>
            </div>

            {!codigoValidado ? (
                <form
                    onSubmit={handleIngresar}
                    className="w-full max-w-full min-w-0 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4 shadow-sm overflow-x-hidden"
                >
                    <div className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-zinc-100 min-w-0">
                        <KeyRound className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <label htmlFor="input-codigo-territorios" className="break-words">
                            Ponga su código para ingresar
                        </label>
                    </div>

                    <input
                        id="input-codigo-territorios"
                        type="text"
                        value={codigoInput}
                        onChange={(e) => {
                            setCodigoInput(e.target.value)
                            if (errorAcceso) setErrorAcceso(null)
                        }}
                        className="w-full max-w-full min-w-0 box-border px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base text-slate-900 dark:text-zinc-100 font-semibold uppercase focus:outline-none focus:border-indigo-600"
                    />

                    {errorAcceso && (
                        <p className="text-sm font-bold text-red-500 break-words">{errorAcceso}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full max-w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-black transition-colors cursor-pointer shadow-sm"
                    >
                        Ingresar
                    </button>
                </form>
            ) : (
                <div className="w-full max-w-full min-w-0 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4 shadow-sm overflow-x-hidden">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-zinc-800 text-emerald-600 dark:text-emerald-400 font-black text-base min-w-0">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span className="truncate">Código válido</span>
                    </div>

                    <FormularioTerritorios />
                </div>
            )}
        </div>
    )
}