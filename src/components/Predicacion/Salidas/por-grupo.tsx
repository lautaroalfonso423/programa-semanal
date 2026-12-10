"use client"

import { DIAS_DE_SEMANA } from "@/src/hooks/datos"
import {
    construirUrlMapa,
    formatearFechaActual,
    SalidaBase,
    SHEET_BASE_URL,
} from "@/src/lib/programaSalidas"
import { Calendar } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { VisualizadorTerritorio } from "./visualizadorTerritorio";
import { FiltroDias } from "./filtroDesplegable";

type SalidaGrupo = SalidaBase

export default function PorGrupo() {
    const [salidas, setSalidas] = useState<SalidaGrupo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [mapUrl, setMapUrl] = useState<string | null>(null)
    const [filtroDia, setFiltroDia] = useState<string>("")

    useEffect(() => {
        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(`${SHEET_BASE_URL}/Tabla_Grupo`)
                if (!res.ok) throw new Error("No se pudieron traer los datos desde el servidor.")

                const data = await res.json()
                if (!Array.isArray(data)) {
                    throw new Error("La hoja de cálculo no devolvió un formato válido o está vacía.")
                }

                const diasNormalizados = DIAS_DE_SEMANA.map((d) => d.trim().toLowerCase())

                const filtradas = data
                    .filter((item: SalidaGrupo) => diasNormalizados.includes((item.Dia || "").trim().toLowerCase()))
                    .map((item: SalidaGrupo) => ({
                        ...item,
                        Dia: (item.Dia || "").trim(),
                        Dato_Adicional: (item.Dato_Adicional || "").trim(),
                    }))

                setSalidas(filtradas)
            } catch (err: any) {
                setError(err.message || "Error al cargar el programa.")
            } finally {
                setLoading(false)
            }
        }

        cargarDatos()
    }, [])

    const salidasFiltradas = useMemo(() => {
    if (!filtroDia) return []
        const diaBuscado = filtroDia.trim().toLowerCase()

        return salidas.filter((item) =>
            item.Dia.trim().toLowerCase().startsWith(diaBuscado)
        )
    }, [salidas, filtroDia])

    const handleSelectTerritory = (territorioVal: string, linkVal: string) => {
        setMapUrl(construirUrlMapa(territorioVal, linkVal))
        document.getElementById("visualizador-mapa")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    if (loading) {
        return <p className="text-base text-slate-600 dark:text-slate-400 p-6 font-medium">Cargando la Base de Datos...</p>
    }

    if (error) {
        return (
            <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-center">
                <p className="text-base text-red-600 dark:text-red-400 font-semibold">{error}</p>
            </div>
        )
    }

    if (salidas.length === 0) {
        return (
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-[#182030]/50 border border-slate-200 dark:border-slate-800 text-center space-y-2">
                <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                    No hay salidas por grupo cargadas actualmente.
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    La hoja de grupos está vacía o aún no tiene registros publicados.
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            

            <VisualizadorTerritorio mapUrl={mapUrl} />

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-[#182030] border border-slate-200 dark:border-slate-800 text-base font-semibold text-slate-800 dark:text-slate-100 shadow-sm">
                <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>{formatearFechaActual()}</span>
            </div>

            {/* Botones de días debajo del visualizador */}
            <FiltroDias valor={filtroDia} onChange={setFiltroDia} />

            {filtroDia && (
                <div className="grid gap-5 sm:grid-cols-2" id="contenedor_salidas_grupales">
                    {salidasFiltradas.length === 0 ? (
                        <p className="text-base text-slate-500 dark:text-slate-400 p-6 col-span-full text-center">
                            No hay salidas para {filtroDia}.
                        </p>
                    ) : (
                        salidasFiltradas.map((element, idx) => (
                            <div
                                key={idx}
                                className="rounded-2xl bg-slate-50 dark:bg-[#182030]/50 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between px-5 py-3.5 bg-indigo-500/10 border-b border-indigo-500/20">
                                        <span className="text-base font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                                            {element.Dia || ""}
                                        </span>
                                        <span className="text-base font-bold text-slate-700 dark:text-slate-200">
                                            {element.Hora || ""}
                                        </span>
                                    </div>

                                    <div className="p-5 space-y-3 text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Ubicación:</strong>{" "}
                                            <a
                                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                                    element.Ubicacion || ""
                                                )}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                                            >
                                                {element.Ubicacion || ""}
                                            </a>
                                        </p>
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Información:</strong>{" "}
                                            <span className="text-base">{element.Dato_Adicional || ""}</span>
                                        </p>
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Conductor:</strong>{" "}
                                            {element.Conductor || ""}
                                        </p>
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Territorio Principal:</strong>{" "}
                                            <button
                                                onClick={() => handleSelectTerritory(element.Territorio, element.Coordenadas)}
                                                className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold bg-transparent border-none p-0 cursor-pointer text-left inline"
                                            >
                                                {element.Territorio || "Ver Territorio"}
                                            </button>
                                             
                                        </p>
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Territorio Secundario:</strong>{" "}
                                            {element.Territorio_Secundario || ""}
                                        </p>
                                    </div>
                                </div>

                                {element.Link_de_Zoom && (
                                    <div className="px-5 pb-5 pt-2">
                                        <a
                                            href={element.Link_de_Zoom}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex w-full items-center justify-center py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold transition-colors shadow"
                                        >
                                            Unirse a Zoom
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    )
}