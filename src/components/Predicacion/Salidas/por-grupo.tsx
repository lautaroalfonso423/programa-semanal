"use client"

import { DIAS_DE_SEMANA } from "@/src/hooks/datos"
import { useCongregacionRecursos } from "@/src/hooks/useCongregacionRecursos"
import { urlTablaDesdeId } from "@/src/lib/congregacionConfig"
import {
    construirUrlMapa,
    formatearFechaActual,
    SalidaBase,
} from "@/src/lib/programaSalidas"
import { Calendar, ClipboardList, X } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { VisualizadorTerritorio } from "./visualizadorTerritorio"
import { FiltroDias } from "./filtroDesplegable"
import { FormularioTerritorios } from "../../../lib/formularioTerritorio"

type SalidaGrupo = SalidaBase

const TABLA_GRUPAL = "Tabla_Grupo"

export default function PorGrupo() {
    const {
        recursos,
        mapa,
        cargando: cargandoRecursos,
        error: errorRecursos,
    } = useCongregacionRecursos()

    const [salidas, setSalidas] = useState<SalidaGrupo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [mapUrl, setMapUrl] = useState<string | null>(null)
    const [filtroDia, setFiltroDia] = useState<string>("")
    const [salidaParaFormulario, setSalidaParaFormulario] = useState<SalidaGrupo | null>(null)

    const urlTabla = useMemo(
        () => urlTablaDesdeId(recursos.predicacion_grupal?.valor, TABLA_GRUPAL),
        [recursos.predicacion_grupal?.valor]
    )

    useEffect(() => {
        if (cargandoRecursos) return

        if (errorRecursos) {
            setError(errorRecursos)
            setLoading(false)
            return
        }

        if (!urlTabla) {
            setError("No hay tabla configurada para las salidas por grupos.")
            setLoading(false)
            return
        }

        const cargarDatos = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await fetch(urlTabla)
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
    }, [urlTabla, cargandoRecursos, errorRecursos])

    const salidasFiltradas = useMemo(() => {
        if (!filtroDia) return []
        const diaBuscado = filtroDia.trim().toLowerCase()

        return salidas.filter((item) =>
            item.Dia.trim().toLowerCase().startsWith(diaBuscado)
        )
    }, [salidas, filtroDia])

    const handleSelectTerritory = (territorioVal: string, linkVal: string) => {
        setMapUrl(construirUrlMapa(territorioVal, linkVal || mapa?.valor || ""))
        document.getElementById("visualizador-mapa")?.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    if (loading || cargandoRecursos) {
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
                                        <button
                                            type="button"
                                            onClick={() => setSalidaParaFormulario(element)}
                                            title="Registrar territorio"
                                            aria-label={`Registrar territorio de ${element.Dia || "la salida"}`}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-500/15 hover:bg-indigo-500/25 active:scale-95 transition-all cursor-pointer"
                                        >
                                            <ClipboardList className="w-6 h-6 shrink-0" />
                                            <span>Registro</span>
                                        </button>
                                    </div>

                                    <div className="p-5 space-y-3 text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                                        <p>
                                            <strong className="font-bold text-slate-900 dark:text-slate-100">Hora de Salida:</strong>{" "}
                                            <span className="text-base">{element.Hora || ""}</span>
                                        </p>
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
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2">
                                            <div className="p-3 rounded-lg border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/30 dark:bg-indigo-950/20">
                                                <p>
                                                    <strong className="font-bold text-slate-900 dark:text-slate-100">Territorio Principal:</strong>{" "}
                                                    <button
                                                        onClick={() => handleSelectTerritory(element.Territorio, element.Coordenadas)}
                                                        className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold bg-transparent border-none p-0 cursor-pointer text-left inline"
                                                    >
                                                        {element.Territorio || "Ver Territorio"}
                                                    </button>
                                                </p>
                                                <p className="mt-1">
                                                    <strong className="font-bold text-slate-900 dark:text-slate-100">Terminar manzanas:</strong>{" "}
                                                    {element.Terminar_Principal || "--"}
                                                </p>
                                            </div>

                                            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40">
                                                <p>
                                                    <strong className="font-bold text-slate-900 dark:text-slate-100">Territorio Secundario:</strong>{" "}
                                                    {element.Territorio_Secundario || ""}
                                                </p>
                                                <p className="mt-1">
                                                    <strong className="font-bold text-slate-900 dark:text-slate-100">Terminar manzanas:</strong>{" "}
                                                    {element.Terminar_Secundario || "--"}
                                                </p>
                                            </div>
                                        </div>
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

            {salidaParaFormulario && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
                    onClick={() => setSalidaParaFormulario(null)}
                >
                    <div
                        className="w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xl overflow-hidden my-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-5 py-3.5 bg-indigo-500/10 border-b border-indigo-500/20">
                            <h3 className="text-base font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">
                                Registrar Territorio {salidaParaFormulario.Dia ? `- ${salidaParaFormulario.Dia}` : ""}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setSalidaParaFormulario(null)}
                                aria-label="Cerrar formulario"
                                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-3 sm:p-4">
                            <FormularioTerritorios
                                territorioInicial={salidaParaFormulario.Territorio || ""}
                                conductorInicial={salidaParaFormulario.Conductor || ""}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
