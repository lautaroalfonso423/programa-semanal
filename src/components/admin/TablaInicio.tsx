'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    BookMarked,
    AlertTriangle,
    ShieldCheck,
    BookOpen,
    ShoppingCart,
    UserCheck,
    CalendarDays,
    BarChart3,
    Table2,
    FileSpreadsheet,
    ExternalLink,
    Download,
    CheckCircle2,
} from 'lucide-react';

interface SeccionDocumentacion {
    id: string;
    titulo: string;
    categoria: string;
    rutaDocumentacion: string;
    archivoPreArmado: string;
    encabezadosCsv: string;
    descripcion: string;
    usoDocumentacion: string;
    pestanasYColumnas: string;
    icon: React.ReactNode;
}

const DOCUMENTACION_TABLAS: SeccionDocumentacion[] = [
    {
        id: 'predi_casa',
        titulo: 'Salidas de Predicación',
        categoria: 'Predicación',
        rutaDocumentacion: '/admin/documentacion/salidas-predicacion',
        archivoPreArmado: 'plantilla-salidas-predicacion.csv',
        encabezadosCsv: 'dia,hora,punto_encuentro,conductor,grupo',
        descripcion:
            'Lee las pestañas configuradas (como Tabla_General y Tabla_Grupo) para armar horarios, ubicaciones, conductores y territorios por día. Al completar "Anotar", el avance se envía a la pestaña Territorios.',
        usoDocumentacion:
            'Consulta esta documentación para verificar qué pestaña alimenta cada vista y cómo se registran los avances antes de editar o reemplazar una hoja.',
        pestanasYColumnas: 'Pestañas: Tabla_General, Tabla_Grupo, Territorios',
        icon: <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
    {
        id: 'predi_carritos',
        titulo: 'Carritos',
        categoria: 'Predicación',
        rutaDocumentacion: '/admin/documentacion/carritos',
        archivoPreArmado: 'plantilla-carritos.csv',
        encabezadosCsv: 'dia,turno,ubicacion,publicador_1,publicador_2',
        descripcion:
            'Muestra los turnos, puntos de exhibición y asignaciones de carritos leídos en tiempo real desde la hoja configurada.',
        usoDocumentacion:
            'Usa su documentación como referencia para mantener la estructura de turnos y evitar desajustes al cargar nuevos horarios.',
        pestanasYColumnas: 'Pestaña: Carritos (orden de columnas fijo)',
        icon: <ShoppingCart className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
    {
        id: 'reu_asignaciones',
        titulo: 'Asignaciones',
        categoria: 'Reuniones',
        rutaDocumentacion: '/admin/documentacion/asignaciones',
        archivoPreArmado: 'plantilla-asignaciones.csv',
        encabezadosCsv: 'fecha,tipo_reunion,parte,asignado,ayudante',
        descripcion:
            'Presenta las partes asignadas y participantes de reunión a partir de los datos cargados en Google Sheets.',
        usoDocumentacion:
            'Revisa esta guía para saber qué columna corresponde a cada asignación y mantener el formato esperado por la vista.',
        pestanasYColumnas: 'Pestaña: Asignaciones (orden de columnas fijo)',
        icon: <UserCheck className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
    {
        id: 'reu_programa',
        titulo: 'Programa Semanal',
        categoria: 'Reuniones',
        rutaDocumentacion: '/admin/documentacion/programa-semanal',
        archivoPreArmado: 'plantilla-programa-semanal.csv',
        encabezadosCsv: 'semana,seccion,tema,encargado,tiempo_min',
        descripcion:
            'Arma la programación semanal de reuniones a partir de las filas y columnas definidas en la hoja.',
        usoDocumentacion:
            'Consulta esta documentación para armar o actualizar la hoja semanal respetando la posición exacta de cada dato.',
        pestanasYColumnas: 'Pestaña: Programa_Semanal (orden de columnas fijo)',
        icon: <CalendarDays className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
    {
        id: 'informes',
        titulo: 'Informes',
        categoria: 'Sin categoría',
        rutaDocumentacion: '/admin/documentacion/informes',
        archivoPreArmado: 'plantilla-informes.csv',
        encabezadosCsv: 'mes,nombre,tipo,horas,cursos',
        descripcion:
            'Centraliza y muestra los registros de informes vinculados a la hoja correspondiente.',
        usoDocumentacion:
            'Usa esta documentación para verificar qué campos lee la vista y cómo preparar el enlace de la hoja.',
        pestanasYColumnas: 'Pestaña: Informes (orden de columnas fijo)',
        icon: <BarChart3 className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
    {
        id: 'control_tablas',
        titulo: 'Control de Tablas y Hojas de Excel',
        categoria: 'Sin categoría (Solo Admin)',
        rutaDocumentacion: '/admin/documentacion/control-tablas',
        archivoPreArmado: 'plantilla-control-tablas.csv',
        encabezadosCsv: 'seccion_id,nombre_tabla,url_hoja,encargado',
        descripcion:
            'Espacio del administrador principal para gestionar las hojas de cálculo conectadas y revisar el estado de cada fuente.',
        usoDocumentacion:
            'Sirve como referencia central para vincular hojas sin alterar nombres de pestañas ni posiciones de columnas.',
        pestanasYColumnas: 'Control central de pestañas y hojas conectadas',
        icon: <Table2 className="w-4 h-4 text-indigo-500 shrink-0" />,
    },
];

export function VistaInicioAdmin() {
    const router = useRouter();
    const [descargadoId, setDescargadoId] = useState<string | null>(null);

    const handleDescargarPreArmada = (doc: SeccionDocumentacion) => {
        const csvContenido = `${doc.encabezadosCsv}\n`;
        const blob = new Blob([csvContenido], {
            type: 'text/csv;charset=utf-8;',
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = doc.archivoPreArmado;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        setDescargadoId(doc.id);
        setTimeout(() => {
            setDescargadoId((prev) => (prev === doc.id ? null : prev));
        }, 2500);
    };

    return (
        <div className="space-y-6">
            {/* Descripción general de la plataforma */}
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-xs space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Descripción y Funcionamiento</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-bold">
                    Conexión Directa con Google Sheets en Tiempo Real
                </h1>
                <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                    Esta plataforma se conecta directamente con Google Sheets (hojas de cálculo) para mostrar y registrar la información en tiempo real, sin necesidad de una base de datos compleja.
                </p>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-slate-200/80 dark:border-zinc-800 space-y-1.5">
                    <div className="flex items-center gap-2 font-semibold text-sm">
                        <FileSpreadsheet className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>Lectura de datos y registro de avances</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                        La aplicación lee las pestañas configuradas (<code className="text-indigo-600 dark:text-indigo-400">Tabla_General</code>, <code className="text-indigo-600 dark:text-indigo-400">Tabla_Grupo</code>, etc.) para armar automáticamente los horarios, ubicaciones, conductores y territorios de cada día. Cuando un conductor completa el formulario de &ldquo;Anotar&rdquo;, los datos se envían de forma automática a la pestaña <code className="text-indigo-600 dark:text-indigo-400">Territorios</code>.
                    </p>
                </div>
            </div>

            {/* Bloque lado a lado: Uso de Documentación vs. Importancia de no tocar nada */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-2">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                        <BookMarked className="w-4 h-4 shrink-0" />
                        <span>Cómo se usa la Documentación</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                        Cada sección tendrá su propia documentación detallada para consultar cómo funciona la lectura y el envío de datos (como el registro en <code className="text-indigo-600 dark:text-indigo-400">Territorios</code> al usar &ldquo;Anotar&rdquo;), cómo preparar hojas nuevas y cómo verificar que todo coincida antes de publicar o compartir enlaces.
                    </p>
                </div>

                <div className="rounded-2xl border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-5 shadow-xs space-y-2">
                    <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-sm">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Importancia de no tocar nada en las tablas</span>
                    </div>
                    <p className="text-xs sm:text-sm text-amber-900/80 dark:text-amber-200/80 leading-relaxed">
                        Para que el sistema funcione sin errores, no cambies los nombres de las pestañas ni el orden de las columnas en la hoja de cálculo. La app lee y guarda cada dato según la posición exacta de su columna; mover o renombrar encabezados puede desordenar los registros o impedir que se carguen.
                    </p>
                </div>
            </div>

            {/* Documentación por sección */}
            <div className="space-y-3.5">
                <div className="px-1">
                    <h2 className="font-bold text-base sm:text-lg">
                        Documentación por Sección y Tabla
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                        Accede a la documentación de cada apartado o descarga su hoja pre armada.
                    </p>
                </div>

                {DOCUMENTACION_TABLAS.map((doc) => {
                    const descargado = descargadoId === doc.id;
                    return (
                        <div
                            key={doc.id}
                            className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs space-y-3"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    {doc.icon}
                                    <h3 className="font-bold text-base">{doc.titulo}</h3>
                                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 font-medium">
                                        {doc.categoria}
                                    </span>
                                </div>
                                <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                                    {doc.pestanasYColumnas}
                                </span>
                            </div>

                            <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                                {doc.descripcion}
                            </p>

                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-slate-200/80 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-300">
                                <strong className="font-semibold">Uso de documentación:</strong>{' '}
                                {doc.usoDocumentacion}
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                <button
                                    type="button"
                                    onClick={() => router.push(doc.rutaDocumentacion)}
                                    className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-xs cursor-pointer transition-all"
                                >
                                    <ExternalLink className="w-4 h-4 shrink-0" />
                                    <span>Leer Documentación</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDescargarPreArmada(doc)}
                                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 hover:bg-slate-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs sm:text-sm font-semibold flex items-center gap-2 cursor-pointer transition-all"
                                >
                                    {descargado ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                            <span>Tabla descargada</span>
                                        </>
                                    ) : (
                                        <>
                                            <Download className="w-4 h-4 shrink-0" />
                                            <span>Descargar tabla pre armada</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
