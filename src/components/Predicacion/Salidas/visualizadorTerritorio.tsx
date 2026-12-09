"use client"

import { MapPin } from "lucide-react"

type VisualizadorTerritorioProps = {
    mapUrl: string | null
}

export function VisualizadorTerritorio({ mapUrl }: VisualizadorTerritorioProps) {
    return (
        <div
            id="visualizador-mapa"
            className="w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-white dark:bg-[#182030] scroll-mt-4"
        >
            <div className="p-4 bg-indigo-500/10 border-b border-indigo-500/20 text-base font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-2.5">
                <MapPin className="w-5 h-5" />
                <span>Visualizador de Territorio en Vivo</span>
            </div>

            {mapUrl ? (
                <>
                    <iframe
                        src={mapUrl}
                        width="100%"
                        height="550"
                        className="w-full border-0"
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                    <div className="px-4 py-4 bg-amber-500/10 border-t border-amber-500/20 text-base text-amber-900 dark:text-amber-200 space-y-2 rounded-b-2xl">
                        <p className="flex items-center gap-2.5">
                            <span className="text-base shrink-0">💡</span>
                            <span>
                                Usa <strong>dos dedos</strong> para mover o hacer zoom en el mapa.
                            </span>
                        </p>
                        <p className="flex items-center gap-2.5">
                            <span className="text-base shrink-0">📌</span>
                            <span>
                                Toca el <strong>bloque de color</strong> para ver el número del territorio.
                            </span>
                        </p>
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center p-12 text-center text-slate-500 dark:text-slate-400 space-y-3">
                    <MapPin className="w-12 h-12 text-indigo-500/40 animate-bounce" />
                    <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                        Toca un territorio en la lista de abajo para empezar a visualizarlo aquí.
                    </p>
                    <p className="text-sm text-slate-400 dark:text-slate-500">
                        El mapa se cargará en este espacio de manera interactiva.
                    </p>
                </div>
            )}
        </div>
    )
}