'use client';

import { useState, useEffect, useCallback, type FormEvent } from 'react';
import {
    Plus,
    Send,
    X,
    RefreshCw,
    Database,
    Eye,
    EyeOff,
    Pencil,
    Trash2,
} from 'lucide-react';
import {
    obtenerRecursosCongregacion,
    type EsParaClave,
    type RecursoCongregacion,
} from '@/src/lib/congregacionConfig';

const OPCIONES_ES_PARA: { value: EsParaClave; label: string }[] = [
    { value: 'predicacion_grupal', label: 'Predicación grupal' },
    { value: 'predicacion_congregacional', label: 'Predicación congregacional' },
    { value: 'predicacion_carritos', label: 'Predicación carritos' },
    { value: 'registro_territorios', label: 'Registro territorios' },
    { value: 'reunion_fin_de_semana', label: 'Reunión fin de semana' },
    { value: 'reunion_entre_semana', label: 'Reunión entre semana' },
    { value: 'eventos', label: 'Eventos' },
    { value: 'asignaciones', label: 'Asignaciones' },
    { value: 'mapa_territorio', label: 'Mapa territorio' },
    { value: 'tabla_principal', label: 'Tabla principal' },
];

interface ControlTablasProps {
    congregacion: string;
}

export function ControlTablas({ congregacion }: ControlTablasProps) {
    const [recursos, setRecursos] = useState<RecursoCongregacion[]>([]);
    const [cargando, setCargando] = useState(false);
    const [errorCarga, setErrorCarga] = useState<string | null>(null);

    // Control de visibilidad (por defecto todos ocultos como contraseña)
    const [visibles, setVisibles] = useState<Record<string, boolean>>({});
    const [borrandoKey, setBorrandoKey] = useState<string | null>(null);

    // Estado del modal (sirve para agregar y modificar)
    const [modalAbierto, setModalAbierto] = useState(false);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [esPara, setEsPara] = useState<EsParaClave>('predicacion_grupal');
    const [dato, setDato] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [estadoMsg, setEstadoMsg] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(
        null
    );

    const cargarRecursos = useCallback(async () => {
        if (!congregacion.trim()) {
            setRecursos([]);
            return;
        }
        try {
            setCargando(true);
            setErrorCarga(null);
            const mapa = await obtenerRecursosCongregacion(congregacion.trim());
            setRecursos(Object.values(mapa));
        } catch (err: any) {
            setErrorCarga(err?.message || 'Error al cargar datos de Links_Hojas.');
        } finally {
            setCargando(false);
        }
    }, [congregacion]);

    useEffect(() => {
        cargarRecursos();
    }, [cargarRecursos]);

    const toggleVisible = (key: string) => {
        setVisibles((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const abrirModalNuevo = () => {
        setModoEdicion(false);
        setEsPara('predicacion_grupal');
        setDato('');
        setEstadoMsg(null);
        setModalAbierto(true);
    };

    const abrirModalEditar = (item: RecursoCongregacion) => {
        setModoEdicion(true);
        setEsPara(item.esPara as EsParaClave);
        setDato(item.valor);
        setEstadoMsg(null);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        if (enviando) return;
        setModalAbierto(false);
        setEstadoMsg(null);
    };

    const handleEnviar = async (e: FormEvent) => {
        e.preventDefault();
        setEstadoMsg(null);

        if (!congregacion.trim()) {
            setEstadoMsg({ tipo: 'error', texto: 'No hay congregación activa.' });
            return;
        }
        if (!dato.trim()) {
            setEstadoMsg({ tipo: 'error', texto: 'Ingresa el ID o link de la tabla.' });
            return;
        }

        try {
            setEnviando(true);
            const res = await fetch('/api/links-hojas', {
                method: modoEdicion ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    congregacion: congregacion.trim(),
                    es_para: esPara,
                    dato: dato.trim(),
                }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || 'No se pudo guardar el dato.');
            }

            setDato('');
            setEstadoMsg({
                tipo: 'ok',
                texto: modoEdicion
                    ? 'Dato actualizado correctamente.'
                    : 'Dato guardado correctamente.',
            });
            await cargarRecursos();
            setModalAbierto(false);
        } catch (err: any) {
            setEstadoMsg({
                tipo: 'error',
                texto: err?.message || 'Error al guardar el dato.',
            });
        } finally {
            setEnviando(false);
        }
    };

    const handleBorrar = async (item: RecursoCongregacion) => {
        const key = String(item.esPara);
        const confirmar = window.confirm(
            `¿Seguro que querés borrar "${key}" de ${congregacion}?`
        );
        if (!confirmar) return;

        try {
            setBorrandoKey(key);
            setErrorCarga(null);

            const res = await fetch('/api/links-hojas', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    congregacion: congregacion.trim(),
                    es_para: key,
                }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || 'No se pudo borrar el dato.');
            }

            await cargarRecursos();
        } catch (err: any) {
            setErrorCarga(err?.message || 'Error al borrar el dato.');
        } finally {
            setBorrandoKey(null);
        }
    };

    return (
        <div className="space-y-5">
            {/* Barra superior con botón para abrir el modal */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 shadow-sm">
                <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                        Control de Tablas (Links_Hojas)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                        Congregación: <strong>{congregacion || 'Sin congregación'}</strong>
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={cargarRecursos}
                        disabled={cargando || !congregacion}
                        className="px-3 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                        title="Actualizar lista"
                    >
                        <RefreshCw className={`w-3.5 h-3.5 ${cargando ? 'animate-spin' : ''}`} />
                        <span>Actualizar</span>
                    </button>

                    <button
                        type="button"
                        onClick={abrirModalNuevo}
                        disabled={!congregacion}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Agregar dato</span>
                    </button>
                </div>
            </div>

            {/* Debajo: datos ya cargados desde Links_Hojas */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 sm:p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-zinc-100">
                    <Database className="w-4 h-4 text-indigo-500" />
                    <span>Datos cargados en Links_Hojas</span>
                </div>

                {cargando ? (
                    <p className="text-sm text-slate-500 dark:text-zinc-400 py-6 text-center animate-pulse">
                        Cargando recursos...
                    </p>
                ) : errorCarga ? (
                    <p className="text-sm font-semibold text-red-500 py-4 text-center">
                        {errorCarga}
                    </p>
                ) : recursos.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-zinc-400 py-6 text-center">
                        No hay datos cargados para esta congregación.
                    </p>
                ) : (
                    <div className="divide-y divide-slate-100 dark:divide-zinc-800">
                        {recursos.map((item) => {
                            const key = String(item.esPara);
                            const estaVisible = Boolean(visibles[key]);
                            const estaBorrando = borrandoKey === key;

                            return (
                                <div
                                    key={key}
                                    className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
                                >
                                    <span className="text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 font-mono shrink-0">
                                        {key}
                                    </span>

                                    <div className="flex items-center gap-2 min-w-0 sm:justify-end">
                                        <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-zinc-300 break-all font-mono bg-slate-50 dark:bg-zinc-950/70 px-2.5 py-1.5 rounded-lg border border-slate-200/70 dark:border-zinc-800 select-all">
                                            {estaVisible ? item.valor : '••••••••••••••••••••'}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => toggleVisible(key)}
                                            className="p-2 rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                                            title={estaVisible ? 'Ocultar dato' : 'Ver dato'}
                                        >
                                            {estaVisible ? (
                                                <EyeOff className="w-4 h-4" />
                                            ) : (
                                                <Eye className="w-4 h-4" />
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => abrirModalEditar(item)}
                                            className="p-2 rounded-lg border border-slate-200 dark:border-zinc-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 transition-colors cursor-pointer shrink-0"
                                            title="Modificar dato"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleBorrar(item)}
                                            disabled={estaBorrando}
                                            className="p-2 rounded-lg border border-slate-200 dark:border-zinc-700 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/15 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                                            title="Borrar dato"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Modal para agregar o modificar dato */}
            {modalAbierto && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    onClick={cerrarModal}
                >
                    <div
                        className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-zinc-800">
                            <h4 className="font-bold text-base text-slate-900 dark:text-zinc-100">
                                {modoEdicion
                                    ? 'Modificar dato en Links_Hojas'
                                    : 'Agregar dato a Links_Hojas'}
                            </h4>
                            <button
                                type="button"
                                onClick={cerrarModal}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleEnviar} className="p-5 space-y-4">
                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-200">
                                    Clave (es_para)
                                </label>
                                <select
                                    value={esPara}
                                    disabled={modoEdicion}
                                    onChange={(e) => setEsPara(e.target.value as EsParaClave)}
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-sm font-semibold focus:outline-none focus:border-indigo-600 disabled:opacity-60"
                                >
                                    {OPCIONES_ES_PARA.map((op) => (
                                        <option key={op.value} value={op.value}>
                                            {op.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-200">
                                    ID o Link (dato)
                                </label>
                                <input
                                    type="text"
                                    value={dato}
                                    onChange={(e) => setDato(e.target.value)}
                                    placeholder="Ej. 1nI54IwM1Fa_uyQwgyuSoBnrp8whplw2HbQTOc2C8V5U"
                                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-sm font-semibold focus:outline-none focus:border-indigo-600"
                                />
                            </div>

                            {estadoMsg && (
                                <p
                                    className={`text-sm font-bold ${
                                        estadoMsg.tipo === 'ok'
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : 'text-red-500'
                                    }`}
                                >
                                    {estadoMsg.texto}
                                </p>
                            )}

                            <div className="flex items-center gap-2.5 pt-1">
                                <button
                                    type="button"
                                    onClick={cerrarModal}
                                    className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-zinc-800 cursor-pointer"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    disabled={enviando}
                                    className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>
                                        {enviando
                                            ? 'Enviando...'
                                            : modoEdicion
                                              ? 'Actualizar'
                                              : 'Guardar'}
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}