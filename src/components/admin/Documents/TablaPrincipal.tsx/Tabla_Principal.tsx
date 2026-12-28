'use client';

import { useState, useEffect } from 'react';
import {
    Database,
    Share2,
    Link2,
    AlertTriangle,
    Maximize2,
    X,
    FileSpreadsheet,
    KeyRound,
    Copy,
    Check,
    Info,
} from 'lucide-react';

const DOC_TABLA_PRINCIPAL = {
    id: 'tabla_principal',
    titulo: 'Tabla Principal — Usuarios y Sesión',
    categoria: 'Administración',
    rutaDocumentacion: '/admin/documentacion/tabla-principal',
    hoja: 'User_Session',
    claveLinksHojas: 'User_Session',
};

const COLUMNAS_TABLA_PRINCIPAL = [
    'nombre',
    'nombramiento',
    'participa_en',
    'estado',
    'rol',
    'contraseña',
] as const;

const NOMBRAMIENTOS_VALIDOS = [
    'Siervo Ministerial',
    'Anciano',
    'Publicador',
    'Precursor Auxiliar',
    'Precursor Regular',
    'Publicador no Bautizado',
] as const;

const VALORES_PARTICIPA_EN = [
    { valor: 'predicacion_reunion', detalle: 'Si participa tanto en predicación como en reunión' },
    { valor: 'predicacion', detalle: 'Si participa solo en predicación' },
    { valor: 'reunion', detalle: 'Si participa solo en reunión' },
    { valor: 'no_participa', detalle: 'En caso de que sea una hermana o no aplique a esos filtros' },
] as const;

const PROMPT_CONTRASENAS = `Generá 20 códigos alfanuméricos en mayúsculas con el formato XXXX-XXXX-XXXX (3 bloques de 4 caracteres separados por guiones). Usá solo letras A-Z y números 0-9, sin espacios ni texto extra, uno por línea.`;

interface ImagenAmpliada {
    src: string;
    alt: string;
}

export function TablaPrincipalDocumentacion() {
    const [imagenAmpliada, setImagenAmpliada] = useState<ImagenAmpliada | null>(null);
    const [copiadoPrompt, setCopiadoPrompt] = useState(false);

    useEffect(() => {
        if (!imagenAmpliada) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setImagenAmpliada(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [imagenAmpliada]);

    const handleCopiarPrompt = async () => {
        try {
            await navigator.clipboard.writeText(PROMPT_CONTRASENAS);
            setCopiadoPrompt(true);
            setTimeout(() => setCopiadoPrompt(false), 1800);
        } catch {
            // ignorar si el navegador bloquea el portapapeles
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 text-slate-800 dark:text-zinc-100">
            {/* Encabezado */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                        {DOC_TABLA_PRINCIPAL.categoria}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-zinc-400">
                        Hoja: {DOC_TABLA_PRINCIPAL.hoja}
                    </span>
                </div>

                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-600 text-white">
                        <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black">
                        {DOC_TABLA_PRINCIPAL.titulo}
                    </h1>
                </div>
            </div>

            {/* Aviso inicial sobre control de usuarios */}
            <div className="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-800/60 p-4 shadow-xs flex items-start gap-3 text-sm">
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-700 dark:text-zinc-200">
                    Como todavía el control de usuarios no está disponible, colocá los nombres como
                    está en la documentación; más adelante desde dentro de la aplicación se podrá
                    agregar y dar los roles correspondientes a cada usuario.
                </p>
            </div>

            {/* Bloque previo: Nombre de la tabla + foto del nombre */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                        <Database className="w-4 h-4 text-indigo-500 shrink-0" />
                        <h2>Nombre de la tabla</h2>
                    </div>
                    <code className="px-3 py-1 rounded-lg text-xs sm:text-sm font-bold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                        {DOC_TABLA_PRINCIPAL.hoja}
                    </code>
                </div>

                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/Tabla_Principal.png',
                                alt: 'Nombre exacto de la hoja User_Session',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/Tabla_Principal.png',
                                    alt: 'Nombre exacto de la hoja User_Session',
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
                            src="/Tabla_Principal.png"
                            alt="Nombre exacto de la hoja User_Session"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Muestra el nombre exacto que debe tener
                        la pestaña para que el sistema valide sesiones, permisos, nombramientos y
                        filtros de participación.
                    </p>
                </div>
            </section>

            {/* 1. Estructura, columnas y valores exactos */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-5">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Database className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>1. Columnas y valores exactos</h2>
                </div>

                <div className="flex flex-wrap gap-1.5">
                    {COLUMNAS_TABLA_PRINCIPAL.map((col) => (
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
                            Respetá los nombres exactos de las columnas y evitá espacios de más.
                            Tanto <strong>nombramiento</strong> como <strong>participa_en</strong> y{' '}
                            <strong>rol</strong> deben cargarse tal cual figuran para que la
                            aplicación los lea bien.
                        </p>
                    </div>
                </div>

                {/* Detalle por columna */}
                <div className="space-y-3">
                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                nombre
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                Texto
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Nombre de la persona registrado en la tabla.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                nombramiento
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                Valor exacto
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Debe ir tal cual está definido en los datos (si no coincide exacto, no
                            lo lee):
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {NOMBRAMIENTOS_VALIDOS.map((nom) => (
                                <code
                                    key={nom}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 border border-slate-200 dark:border-zinc-700"
                                >
                                    {nom}
                                </code>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                participa_en
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                Filtros de registro y asignaciones
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Define en qué filtros aparece para registro en la predicación o en
                            asignaciones de las reuniones:
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 list-disc pl-5">
                            {VALORES_PARTICIPA_EN.map((item) => (
                                <li key={item.valor}>
                                    <code className="font-bold text-indigo-600 dark:text-indigo-400">
                                        {item.valor}
                                    </code>
                                    : {item.detalle}.
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                estado
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                Estado de cuenta
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Indica el estado de la cuenta: <code>aprobado</code> o{' '}
                            <code>suspendido</code>.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                rol
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                user o admin
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Aunque existan otros roles definidos en el sistema, acá usá únicamente{' '}
                            <code>user</code> o <code>admin</code>.
                        </p>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 p-3.5 bg-slate-50/40 dark:bg-zinc-950/40 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <code className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                contraseña
                            </code>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                                Acceso de admin
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                            Es para el acceso de admin: puede ser una contraseña única para todos
                            los admin o darle una contraseña a cada admin dependiendo el rol, y
                            cada uno elige la suya.
                        </p>

                        <div className="rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 p-3.5 space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                    <KeyRound className="w-3.5 h-3.5 shrink-0" />
                                    <span>Prompt para generar contraseñas con IA</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopiarPrompt}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white inline-flex items-center gap-1.5 cursor-pointer transition"
                                >
                                    {copiadoPrompt ? (
                                        <>
                                            <Check className="w-3.5 h-3.5" />
                                            <span>Copiado</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            <span>Copiar código</span>
                                        </>
                                    )}
                                </button>
                            </div>
                            <pre className="text-xs font-mono whitespace-pre-wrap text-slate-700 dark:text-zinc-200 bg-slate-50 dark:bg-zinc-950/70 p-2.5 rounded-lg border border-slate-200/70 dark:border-zinc-800">
                                {PROMPT_CONTRASENAS}
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Espacio ampliable para imagen de ejemplo */}
                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/PrincipalColumnas.png',
                                alt: 'Ejemplo de carga en tabla_principal',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/PrincipalColumnas.png',
                                    alt: 'Ejemplo de carga en tabla_principal',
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
                            src="/PrincipalColumnas.png"
                            alt="Ejemplo de carga en tabla_principal"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        Los datos deben quedar exactamente igual que en la imagen; si no, el script
                        fallará al ejecutarse.
                    </p>
                </div>
            </section>

            {/* 2. Compartir con rol Editor */}
            <section className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
                    <Share2 className="w-4 h-4 text-indigo-500 shrink-0" />
                    <h2>2. Compartir tabla_principal (Rol: Editor)</h2>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    En esta tabla tenés que compartir con rol <strong>Editor</strong> (y no solo
                    lector), ya que dentro de la aplicación también se podrán cambiar roles,
                    estados y demás datos.
                </p>

                <div className="space-y-2.5">
                    <div
                        onClick={() =>
                            setImagenAmpliada({
                                src: '/AccesoEditor.png',
                                alt: 'Configuración de permisos con rol Editor',
                            })
                        }
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setImagenAmpliada({
                                    src: '/AccesoEditor.png',
                                    alt: 'Configuración de permisos con rol Editor',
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
                            src="/AccesoEditor.png"
                            alt="Configuración de permisos con rol Editor"
                            className="mx-auto max-h-96 w-full rounded-lg object-contain"
                        />
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-300 px-1">
                        <strong>Para qué sirve:</strong> Muestra dónde configurar el permiso en{' '}
                        <strong>Editor</strong> y copiar el enlace para vincular la hoja.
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
                    <code>{DOC_TABLA_PRINCIPAL.claveLinksHojas}</code> para que se vincule con la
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