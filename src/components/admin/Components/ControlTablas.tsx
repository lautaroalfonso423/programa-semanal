'use client';

import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import type { EsParaClave } from '@/src/lib/congregacionConfig';

const OPCIONES_ES_PARA: { value: EsParaClave; label: string }[] = [
    { value: 'predicacion_grupal', label: 'Predicación grupal' },
    { value: 'predicacion_congregacional', label: 'Predicación congregacional' },
    { value: 'predicacion_carritos', label: 'Predicación carritos' },
    { value: 'reunion_entre_semana', label: 'Reunión entre semana' },
    { value: 'reunion_fin_de_semana', label: 'Reunión fin de semana' },
    { value: 'mapa_territorio', label: 'Mapa territorio' },
    { value: 'eventos', label: 'Eventos' },
    { value: 'asignaciones', label: 'Asignaciones' },
    { value: 'registro_territorios', label: 'Registro territorios' },
    { value: 'tabla_principal', label: 'Tabla principal' },
];

interface ControlTablasProps {
    congregacion: string;
}

export function ControlTablas({ congregacion }: ControlTablasProps) {
    const [esPara, setEsPara] = useState<EsParaClave>('asignaciones');
    const [dato, setDato] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [estadoMsg, setEstadoMsg] = useState<{ tipo: 'ok' | 'error'; texto: string } | null>(
        null
    );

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
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    congregacion: congregacion.trim(),
                    es_para: esPara,
                    dato: dato.trim(),
                }),
            });

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(data.error || 'No se pudo guardar el ID de tabla.');
            }

            setDato('');
            setEstadoMsg({ tipo: 'ok', texto: 'ID de tabla enviado correctamente.' });
        } catch (err: any) {
            setEstadoMsg({
                tipo: 'error',
                texto: err?.message || 'Error al enviar el ID de tabla.',
            });
        } finally {
            setEnviando(false);
        }
    };

    return (
        <form
            onSubmit={handleEnviar}
            className="max-w-lg rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-4 shadow-sm"
        >
            <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                    Enviar ID de Tabla a Links_Hojas
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                    Congregación: <strong>{congregacion || 'Sin congregación'}</strong>
                </p>
            </div>

            <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-200">
                    Destino (es_para)
                </label>
                <select
                    value={esPara}
                    onChange={(e) => setEsPara(e.target.value as EsParaClave)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/70 border border-slate-300 dark:border-zinc-700 text-sm font-semibold focus:outline-none focus:border-indigo-600"
                >
                    {OPCIONES_ES_PARA.map((op) => (
                        <option key={op.value} value={op.value}>
                            {op.label} ({op.value})
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-700 dark:text-zinc-200">
                    ID o Link de la tabla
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

            <button
                type="submit"
                disabled={enviando}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
                <Send className="w-4 h-4" />
                <span>{enviando ? 'Enviando...' : 'Guardar ID'}</span>
            </button>
        </form>
    );
}