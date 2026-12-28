'use client';

import { useState, useEffect } from 'react';
import {
    BookOpen,
    Database,
    Share2,
    AlertTriangle,
    MapPin,
    ListChecks,
    Maximize2,
    X,
    Link2,
    FileSpreadsheet,
} from 'lucide-react';

const DOC_TABLA_GENERAL = {
    id: 'predi_casa_tabla_general',
    titulo: 'Salidas de Predicación — Tabla_General',
    categoria: 'Predicación',
    rutaDocumentacion: '/admin/documentacion/salidas-predicacion/tabla-general',
    hoja: 'Tabla_General',
};

export const DIAS_DE_SEMANA = [
    'Lunes Tarde',
    'Martes Mañana',
    'Martes Tarde',
    'Miércoles Mañana',
    'Miércoles Tarde',
    'Jueves Mañana',
    'Jueves Tarde',
    'Viernes Mañana',
    'Viernes Tarde',
    'Sabado Mañana',
    'Sabado Tarde',
    'Domingo Mañana',
    'Domingo Tarde',
] as const;

interface DetalleColumnaGeneral {
    columna: string;
    tipoDato: string;
    explicacion: string;
}

const DETALLE_COLUMNAS_TABLA_GENERAL: DetalleColumnaGeneral[] = [
    {
        columna: 'Dia',
        tipoDato: 'Desplegable (lista cerrada)',
        explicacion:
            'Debe ir exactamente uno de los valores de DIAS_DE_SEMANA tal cual está escrito (incluyendo tildes y mayúsculas donde corresponda). Si se escribe distinto o con variaciones, la aplicación no lo renderiza.',
    },
    {
        columna: 'Hora',
        tipoDato: 'Fecha / Hora',
        explicacion:
            'Define el horario en que inicia la salida de predicación para ese turno.',
    },
    {
        columna: 'Dato_Adicional',
        tipoDato: 'Desplegable',
        explicacion:
            'Campo desplegable para indicar información extra como la congregación, modalidad por Zoom u otro dato conveniente para la salida.',
    },
    {
        columna: 'Ubicacion',
        tipoDato: 'Texto',
        explicacion:
            'Indica el punto de encuentro; se recomienda colocar la calle tal como aparece en Google Maps.',
    },
    {
        columna: 'Conductor',
        tipoDato: 'Desplegable',
        explicacion:
            'Se recomienda cargar los nombres de los conductores en un desplegable para seleccionar de forma consistente quién dirige la salida.',
    },
    {
        columna: 'Territorio',
        tipoDato: 'Número',
        explicacion:
            'Número del territorio asignado a la salida. Debe cargarse como número.',
    },
    {
        columna: 'Terminar_Principal',
        tipoDato: 'Texto',
        explicacion:
            'Indica qué manzanas faltan por completar de ese territorio principal (por ejemplo, las letras o manzanas pendientes).',
    },
    {
        columna: 'Coordenadas',
        tipoDato: 'Desplegable / Texto con formato estricto',
        explicacion:
            'Se recomienda cargar las coordenadas del territorio en un desplegable con el formato exacto: latitud, longitud (numero_territorio), por ejemplo: -27.507193994851352, -58.956581579860156 (102). Funciona con Google Maps; si el territorio está en PDF no va a funcionar.',
    },
    {
        columna: 'Territorio_Secundario',
        tipoDato: 'Número',
        explicacion:
            'Número de un territorio secundario si la salida contempla una segunda opción o respaldo. Debe ir como número.',
    },
    {
        columna: 'Terminar_Secundario',
        tipoDato: 'Texto',
        explicacion:
            'Indica qué manzanas faltan por completar del territorio secundario, siguiendo el mismo criterio que Terminar_Principal.',
    },
    {
        columna: 'Link_de_Zoom',
        tipoDato: 'Texto / Enlace',
        explicacion:
            'Enlace de conexión por Zoom cuando la salida o reunión previa lo requiera.',
    },
];

interface ImagenAmpliada {
    src: string;
    alt: string;
}

export function SalidasCongregacionalDocumentacion() {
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
                        {DOC_TABLA_GENERAL.categoria}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                        Hoja: {DOC_TABLA_GENERAL.hoja}
                    </span>
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-600 text-white">
                        <BookOpen className="w-5 h-5" />
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black">
                        {DOC_TABLA_GENERAL.titulo}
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
                        {DOC_TABLA_GENERAL.hoja}
                    </code>
                </div>

                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/General.png',
                                alt: 'Nombre exacto de la pestaña Tabla_Grupo',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/General.png',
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
                            src="/General.png"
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

            {/* 1. Tabla_General: detalle de columnas, tipos y reglas */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-5">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Database className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>1. Estructura, columnas y tipos de dato</h2>
                </div>

                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 p-3.5 flex items-start gap-2.5 text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-slate-700 dark:text-zinc-200">
                        <p>
                            La hoja debe llamarse <strong>Tabla_General</strong> y respetar los
                            nombres exactos de columnas. En cada dato cargado debés{' '}
                            <strong>evitar espacios de más o vacíos</strong> para que la aplicación no
                            lo tome como un dato vacío o inválido.
                        </p>
                        <p>
                            Los mapas trabajan con <strong>Google Maps</strong>: si tenés un
                            territorio en <strong>PDF</strong>, no va a funcionar.
                        </p>
                    </div>
                </div>

                {/* Lista desplegable obligatoria para Dia */}
                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950/70 border border-slate-200 dark:border-zinc-800 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                        <ListChecks className="w-4 h-4 shrink-0" />
                        <span>Valores obligatorios para la columna Dia (DIAS_DE_SEMANA)</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-300">
                        Cargá en el desplegable de <strong>Dia</strong> exactamente estas opciones
                        tal cual figuran:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                        {DIAS_DE_SEMANA.map((diaItem) => (
                            <code
                                key={diaItem}
                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 border border-slate-200 dark:border-zinc-700"
                            >
                                {diaItem}
                            </code>
                        ))}
                    </div>
                </div>

                {/* Detalle columna por columna */}
                <div className="space-y-2.5">
                    {DETALLE_COLUMNAS_TABLA_GENERAL.map((item) => (
                        <div
                            key={item.columna}
                            className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-1"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                    {item.columna}
                                </code>
                                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                    {item.tipoDato}
                                </span>
                            </div>
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                                {item.explicacion}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Formato exacto de Coordenadas */}
                <div className="rounded-xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-800/60 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-indigo-700 dark:text-indigo-300">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>Formato correcto para Coordenadas</span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-zinc-200">
                        Colocá las coordenadas a la izquierda y entre paréntesis a la derecha el
                        número del territorio, sin espacios extra que rompan el formato:
                    </p>
                    <code className="block px-3 py-2 rounded-lg text-xs sm:text-sm font-bold bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 border border-indigo-200 dark:border-indigo-800 break-all">
                        -27.507193994851352, -58.956581579860156 (102)
                    </code>
                </div>

                {/* Bloque 1: Cómo obtener y colocar coordenadas */}
                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/Coordenadas.png',
                                alt: 'Cómo obtener y copiar coordenadas desde el mapa',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/Coordenadas.png',
                                    alt: 'Cómo obtener y copiar coordenadas desde el mapa',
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
                            src="/Coordenadas.png"
                            alt="Cómo obtener y copiar coordenadas desde el mapa"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve y cómo usarlo:</strong> Esta captura muestra cómo
                        sacar las coordenadas exactas de un punto en el mapa para pegarlas luego en
                        la columna <code>Coordenadas</code> junto al número de territorio. Hacé clic
                        izquierdo sobre el punto para marcarlo con el círculo gris y luego clic
                        derecho sobre ese mismo punto; el primer dato que aparece son las
                        coordenadas y al hacerles clic izquierdo se copian al portapapeles.
                    </p>
                </div>

                {/* Bloque 2: Estructura final de columnas de Tabla_General */}
                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/NombreColumnas.png',
                                alt: 'Estructura final de columnas en Tabla_General',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/NombreColumnas.png',
                                    alt: 'Estructura final de columnas en Tabla_General',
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
                            src="/NombreColumnas.png"
                            alt="Estructura final de columnas en Tabla_General"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Sirve como referencia visual de cómo debe
                        quedar armada la hoja con sus encabezados exactos una vez terminada la
                        configuración de columnas.
                    </p>
                </div>
            </section>

            {/* 2. Compartir Tabla_General con rol Lector */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Share2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>2. Compartir Tabla_General (Rol: Lector)</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    Compartí el enlace de la hoja y dejá el permiso en <strong>Lector</strong>.
                    Por el momento solo se utiliza en modo lectura porque no se envía ningún dato
                    hacia esta tabla.
                </p>

                {/* Bloque 3: Compartir enlace con rol Lector */}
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
                    <code>predicacion_congregacional</code> para que se vincule con la aplicación y
                    colocá el ID abajo de la tabla creada. Una vez guardado solo queda esperar que
                    se termine de vincular; cargá algunos datos a modo de prueba y si aparecen ya
                    está lista para usarse.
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