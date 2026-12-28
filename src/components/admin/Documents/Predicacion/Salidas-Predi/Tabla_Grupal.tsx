'use client';

import { useState, useEffect } from 'react';
import {
    Users,
    CopyPlus,
    Share2,
    Link2,
    AlertTriangle,
    Maximize2,
    X,
    Image as ImageIcon,
    FileSpreadsheet,
} from 'lucide-react';

const DOC_TABLA_GRUPO = {
    id: 'predi_casa_tabla_grupo',
    titulo: 'Salidas de Predicación — Tabla_Grupo',
    categoria: 'Predicación',
    rutaDocumentacion: '/admin/documentacion/salidas-predicacion/tabla-grupo',
    hoja: 'Tabla_Grupo',
    claveLinksHojas: 'predicacion_grupal',
};

const COLUMNAS_TABLA_GRUPO = [
    'Dia',
    'Hora',
    'Ubicacion',
    'Dato_Adicional',
    'Conductor',
    'Territorio',
    'Terminar_Principal',
    'Coordenadas',
    'Territorio_Secundario',
    'Terminar_Secundario',
    'Link_de_Zoom',
] as const;

interface ImagenAmpliada {
    src: string;
    alt: string;
}

export function SalidasGrupalesDocumentacion() {
    const [imagenAmpliada, setImagenAmpliada] = useState<ImagenAmpliada | null>(null);

    useEffect(() => {
        if (!imagenAmpliada) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setImagenAmpliada(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [imagenAmpliada]);

    return (
        <div className="max-w-4xl mx-auto space-y-6 text-slate-800 dark:text-zinc-100">
            {/* Encabezado */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                        {DOC_TABLA_GRUPO.categoria}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                        Hoja: {DOC_TABLA_GRUPO.hoja}
                    </span>
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-600 text-white">
                        <Users className="w-5 h-5" />
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black">
                        {DOC_TABLA_GRUPO.titulo}
                    </h1>
                </div>
            </div>

            {/* Bloque previo: Nombre de la tabla + foto del nombre */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                        <FileSpreadsheet className="w-4 h-4 text-indigo-500 shrink-0" />
                        <h2>Nombre de la tabla</h2>
                    </div>
                    <code className="px-3 py-1 rounded-lg text-xs sm:text-sm font-bold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                        {DOC_TABLA_GRUPO.hoja}
                    </code>
                </div>

                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/Grupo.png',
                                alt: 'Nombre exacto de la pestaña Tabla_Grupo',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/Grupo.png',
                                    alt: 'Nombre exacto de la pestaña Tabla_Grupo',
                                });
                            }
                        }}
                        className="group relative rounded-xl border-2 border-dashed border-slate-300 dark:border-zinc-700 bg-slate-50/70 dark:bg-zinc-950/50 p-4 min-h-[180px] flex flex-col items-center justify-center cursor-zoom-in transition hover:border-indigo-400"
                        title="Clic para ampliar imagen"
                    >
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-black/65 text-white opacity-90 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ampliar</span>
                        </span>
                        <img
                            src="/Grupo.png"
                            alt="Nombre exacto de la pestaña Tabla_Grupo"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Muestra cómo debe llamarse exactamente la
                        pestaña en la hoja de cálculo para que la aplicación reconozca los datos
                        de salidas grupales.
                    </p>
                </div>
            </section>

            {/* 1. Duplicar desde Tabla_General y detalle de Dato_Adicional */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-5">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <CopyPlus className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>1. Duplicar desde Tabla_General y criterio de Dato_Adicional</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    Esta tabla lleva exactamente los mismos datos y columnas que{' '}
                    <strong>Tabla_General</strong>. Podés duplicar <strong>Tabla_General</strong>{' '}
                    haciendo <strong>clic derecho sobre el nombre de la pestaña</strong> y
                    eligiendo <strong>Duplicar</strong>, y luego cambiarle el nombre para que quede
                    exactamente <strong>Tabla_Grupo</strong> (respetando mayúsculas y guion bajo).
                </p>

                {/* Espacio ampliable para imagen del paso Duplicar */}
                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/Duplicar.png',
                                alt: 'Cómo duplicar Tabla_General desde el menú de la pestaña',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/Duplicar.png',
                                    alt: 'Cómo duplicar Tabla_General desde el menú de la pestaña',
                                });
                            }
                        }}
                        className="group relative rounded-xl border-2 border-dashed border-slate-300 dark:border-zinc-700 bg-slate-50/70 dark:bg-zinc-950/50 p-4 min-h-[180px] flex flex-col items-center justify-center cursor-zoom-in transition hover:border-indigo-400"
                        title="Clic para ampliar imagen"
                    >
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-black/65 text-white opacity-90 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ampliar</span>
                        </span>
                        <img
                            src="/Duplicar.png"
                            alt="Cómo duplicar Tabla_General desde el menú de la pestaña"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Ilustra cómo clonar la estructura de{' '}
                        <code>Tabla_General</code> con clic derecho → <strong>Duplicar</strong> y
                        renombrar la copia a <code>Tabla_Grupo</code> sin tener que volver a armar
                        las columnas desde cero.
                    </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                    {COLUMNAS_TABLA_GRUPO.map((col) => (
                        <code
                            key={col}
                            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 border border-slate-200 dark:border-zinc-700"
                        >
                            {col}
                        </code>
                    ))}
                </div>

                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 p-3.5 flex items-start gap-2.5 text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-slate-700 dark:text-zinc-200">
                        <p>
                            <strong>Único cambio clave en los datos:</strong> en la columna{' '}
                            <code>Dato_Adicional</code>, al tratarse de salidas de grupos, deben ir
                            los <strong>grupos que tiene la congregación</strong>, dejando afuera
                            datos de congregación o Zoom en ese campo.
                        </p>
                        <p>
                            Recordá evitar espacios de más en cada celda para que la aplicación no lo
                            tome como dato vacío.
                        </p>
                    </div>
                </div>

                {/* Apartado para imagen de ejemplo (igual al bloque de capturas) */}
                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/GruposSelector.png',
                                alt: 'Ejemplo de carga en Tabla_Grupo con grupos en Dato_Adicional',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/GruposSelector.png',
                                    alt: 'Ejemplo de carga en Tabla_Grupo con grupos en Dato_Adicional',
                                });
                            }
                        }}
                        className="group relative rounded-xl border-2 border-dashed border-slate-300 dark:border-zinc-700 bg-slate-50/70 dark:bg-zinc-950/50 p-4 min-h-[200px] flex flex-col items-center justify-center cursor-zoom-in transition hover:border-indigo-400"
                        title="Clic para ampliar imagen"
                    >
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-black/65 text-white opacity-90 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ampliar</span>
                        </span>
                        <img
                            src="/GruposSelector.png"
                            alt="Ejemplo de carga en Tabla_Grupo con grupos en Dato_Adicional"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Muestra un ejemplo visual de cómo queda
                        cargada <strong>Tabla_Grupo</strong> colocando los grupos de la
                        congregación en <code>Dato_Adicional</code> y manteniendo el resto de las
                        columnas alineadas.
                    </p>
                </div>
            </section>

            {/* 2. Compartir Tabla_Grupo con rol Lector */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Share2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>2. Compartir Tabla_Grupo (Rol: Lector)</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    Compartí el enlace de la hoja y dejá el permiso en <strong>Lector</strong>.
                    Por el momento solo se utiliza en modo lectura porque no se envía ningún dato
                    hacia esta tabla.
                </p>

                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/Roles.png',
                                alt: 'Configuración de permisos y enlace compartido con rol Lector',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/Roles.png',
                                    alt: 'Configuración de permisos y enlace compartido con rol Lector',
                                });
                            }
                        }}
                        className="group relative rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/50 p-3 sm:p-4 cursor-zoom-in transition hover:border-indigo-400"
                        title="Clic para ampliar imagen"
                    >
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold bg-black/65 text-white opacity-90 group-hover:opacity-100">
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ampliar</span>
                        </span>
                        <img
                            src="/Roles.png"
                            alt="Configuración de permisos y enlace compartido con rol Lector"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Muestra dónde configurar el permiso para
                        que la aplicación pueda leer la hoja y dónde obtener el enlace a vincular.
                        En roles tenés que apretar compartir; a la derecha verás las asignaciones
                        en las que está la tabla y, una vez vinculada, volvés a apretar compartir
                        para copiar la URL.
                    </p>
                </div>
            </section>

            {/* 3. Uso de la URL */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Link2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>3. Uso de la URL</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    Ya con la URL, la forma de que aparezca en la aplicación es{' '}
                    <strong>extrayendo el ID</strong> de ella.
                </p>

                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-slate-200 dark:border-zinc-800 p-4 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        Ejemplo de dónde empieza y termina el ID en la URL
                    </p>

                    <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 font-mono text-xs sm:text-sm break-all leading-relaxed">
                        <span className="text-slate-400 dark:text-zinc-500">
                            https://docs.google.com/spreadsheets/d/
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-500/30 text-indigo-700 dark:text-indigo-200 font-bold border border-indigo-300 dark:border-indigo-500/50">
                            122SwD53EyAELMR6x-dD86eRVIW4Uva-9W8yOtpred9k
                        </span>
                        <span className="text-slate-400 dark:text-zinc-500">
                            /edit?usp=sharing
                        </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-300">
                        El ID es únicamente la parte resaltada: empieza justo después de{' '}
                        <code>/d/</code> y termina justo antes de <code>/edit</code>.
                    </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    Con ese ID ve al apartado <strong>Control de Tablas</strong>, seleccioná{' '}
                    <strong>Agregar dato</strong>, en la clave colocá{' '}
                    <code>{DOC_TABLA_GRUPO.claveLinksHojas}</code> para que se vincule con la
                    aplicación y colocá el ID abajo de la tabla creada. Una vez guardado solo queda
                    esperar que se termine de vincular; cargá algunos datos a modo de prueba y si
                    aparecen ya está lista para usarse.
                </p>
            </section>

            {/* Modal ampliado (Lightbox) */}
            {imagenAmpliada && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setImagenAmpliada(null)}
                >
                    <div
                        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center gap-3"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setImagenAmpliada(null)}
                            className="self-end p-2 rounded-xl bg-zinc-900/90 text-white hover:bg-zinc-800 border border-zinc-700 cursor-pointer"
                            title="Cerrar vista ampliada"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <img
                            src={imagenAmpliada.src}
                            alt={imagenAmpliada.alt}
                            className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain shadow-2xl bg-white dark:bg-zinc-900 p-2"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}