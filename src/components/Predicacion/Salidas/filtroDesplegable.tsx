"use client"

import { DIAS_DE_SEMANA } from "@/src/hooks/datos"
import { useMemo } from "react"

type FiltroDiasProps = {
    valor: string
    onChange: (dia: string) => void
}

export function FiltroDias({ valor, onChange }: FiltroDiasProps) {
    const diasUnicos = useMemo(() => {
        const base = DIAS_DE_SEMANA.map((d) => d.trim().split(" ")[0])
        return Array.from(new Set(base))
    }, [])

    return (
        <div className="grid grid-cols-7 gap-1.5 w-full max-w-md mx-auto sm:mx-0">
            {diasUnicos.map((dia) => {
                const activo = valor === dia
                const etiquetaCorta = dia.slice(0, 3)

                return (
                    <button
                        key={dia}
                        type="button"
                        title={dia}
                        aria-label={dia}
                        onClick={() => onChange(activo ? "" : dia)}
                        className={`w-10 h-10 sm:w-11 sm:h-11 mx-auto flex items-center justify-center rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer select-none ${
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
    )
}