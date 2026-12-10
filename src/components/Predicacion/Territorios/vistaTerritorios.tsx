"use client"

import { useState } from "react"
import { CheckCircle2, KeyRound, LogOut, MapPinned } from "lucide-react"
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

    const handleSalir = () => {
        setCodigoValidado(null)
        setCodigoInput("")
        setErrorAcceso(null)
    }

    return (
        <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-3">
                <MapPinned className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-base font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                    Esta sección se podrán cargar los territorios y manzanas completados.
                </p>
            </div>

            {!codigoValidado ? (
                <form
                    onSubmit={handleIngresar}
                    className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-4 shadow-sm"
                >
                    <div className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-zinc-100">
                        <KeyRound className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <label htmlFor="input-codigo-territorios">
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
                    
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-base text-slate-900 dark:text-zinc-100 font-semibold uppercase focus:outline-none focus:border-indigo-600"
                    />

                    {errorAcceso && (
                        <p className="text-sm font-bold text-red-500">{errorAcceso}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-base font-black transition-colors cursor-pointer shadow-sm"
                    >
                        Ingresar
                    </button>
                </form>
            ) : (
                <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-zinc-800">
                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-black text-base">
                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                            <span>Código válido</span>
                        </div>
                    </div>

                    <FormularioTerritorios />
                </div>
            )}
        </div>
    )
}