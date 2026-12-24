"use client"

import { LucideIcon } from "lucide-react"

export type ControlAtalaya = {
    Domingo?: string
    Permisos_Reunion_Fin_Semana?: string
}

export type Atalaya = {
    Dia_Fin_Semana: string
    Presidente: string
    Cantico_inicio: string
    Titulo_Discurso: string
    Discursante: string
    Congregacion: string
    Cantico_intermedio: string
    Conductor_Atalaya: string
    Lector_atalaya: string
    Cantico_final: string
    Oracion_Final: string
    Grupo_Limpieza: string
    Encargado: string
}

export function FilaResumen({ label, valor }: { label: string; valor?: string }) {
    return (
        <div className="flex justify-between items-center py-2 px-1 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0 text-base">
            <span className="font-semibold text-zinc-500 dark:text-zinc-400">{label}:</span>
            <strong className="text-zinc-900 dark:text-zinc-100 font-extrabold">{valor || "—"}</strong>
        </div>
    )
}

export function EncabezadoSeccion({ icon: Icon, titulo }: { icon: LucideIcon; titulo: string }) {
    return (
        <header className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-zinc-800">
            <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
                {titulo}
            </h3>
        </header>
    )
}
