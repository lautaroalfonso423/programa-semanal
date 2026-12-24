"use client"

import { LucideIcon } from "lucide-react"

export type TablaPrincipal = {
    Miercoles: string
    Permisos_Reunion_Entre_Semana: string
}

export type Tesoro = {
    Dia_Tesoros: string
    Presidente: string
    "Sala B": string
    Cantico: string
    Oracion: string
    Titulo_Tesoros: string
    Discursante: string
    Conductor_Perlas: string
    Lectura_Biblia: string
    Lector_A: string
    Lector_B: string
}

export type Maestro = {
    Dia_Mejores_Maestros: string
    Titulo: string
    Tiempo: string
    Asignados_Sala_A: string
    Asignados_Sala_B: string
}

export type VidaCristiana = {
    Dia_Vida_Cristiana: string
    Cantico_Intermedio: string
    Primer_Discurso: string
    Tiempo_P: string
    Discursante_Primer_Discurso: string
    Segundo_Discurso: string
    Tiempo_S: string
    Discursante_Segundo_Discurso: string
    Numero_Estudio_Biblico?: string
    Conductor_Lector: string
    Cantico_Final: string
    Oracion_Final: string
    Grupo_Limpieza: string
    Encargado: string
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

export function FilaDato({ label, valor }: { label: string; valor?: string }) {
    return (
        <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0">
            <span className="font-semibold text-zinc-500 dark:text-zinc-400">{label}:</span>
            <strong className="text-zinc-900 dark:text-zinc-100 font-extrabold">{valor || "—"}</strong>
        </div>
    )
}

export function BadgeTiempo({ minutos }: { minutos?: string }) {
    return (
        <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-900 px-2.5 py-1 rounded-lg shrink-0">
            ({minutos || "—"} mins.)
        </span>
    )
}

export function TarjetaAsignacion({
    titulo,
    tiempo,
    etiquetaPersona,
    persona,
}: {
    titulo: string
    tiempo?: string
    etiquetaPersona: string
    persona?: string
}) {
    return (
        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/60 space-y-2.5">
            <div className="flex justify-between items-center gap-2">
                <p className="text-base font-black text-indigo-600 dark:text-indigo-400">{titulo}</p>
                <BadgeTiempo minutos={tiempo} />
            </div>
            <p className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 pt-1">
                {etiquetaPersona}: <span className="font-normal">{persona || "—"}</span>
            </p>
        </div>
    )
}
