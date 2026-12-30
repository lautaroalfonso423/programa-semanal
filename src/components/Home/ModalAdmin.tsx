'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, KeyRound, CheckCircle2, User, Building2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
    obtenerCongregacionesDisponibles,
    obtenerUsuariosSession,
    type UsuarioSession,
} from '@/src/lib/congregacionConfig';
import { Datos_User_Session } from '@/src/hooks/datos';

interface FilaAdmin extends UsuarioSession {
    congregacion: string;
}

interface CodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit?: (usuario: FilaAdmin) => void;
}

const limpiarNombreConAcentos = (texto: string) =>
    texto.replace(/\s+/g, ' ').trim().toLowerCase();

export function CodeModal({ isOpen, onClose, onSubmit }: CodeModalProps) {
    const router = useRouter();
    const [filas, setFilas] = useState<FilaAdmin[]>([]);
    const [congregacionActiva, setCongregacionActiva] = useState('');
    const [congregacionesFallback, setCongregacionesFallback] = useState<string[]>([]);
    const [nombre, setNombre] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    // Resolver congregación desde la sesión validada (o fallback si abren el modal directo)
    useEffect(() => {
        if (!isOpen) return;
        setNombre('');
        setCode('');
        setError('');
        setTimeout(() => inputRef.current?.focus(), 100);

        let congGuardada = '';
        try {
            const raw = localStorage.getItem('usuarioValidado');
            if (raw) {
                const parsed = JSON.parse(raw) as { congregacion?: string };
                congGuardada = (parsed.congregacion || '').trim();
            }
        } catch {
            // ignorar error de parseo
        }

        if (congGuardada) {
            setCongregacionActiva(congGuardada);
        } else {
            setCongregacionActiva('');
            obtenerCongregacionesDisponibles()
                .then(setCongregacionesFallback)
                .catch(() => setError('No se pudieron cargar las congregaciones.'));
        }
    }, [isOpen]);

    // Cargar User_Session desde tabla_principal según la congregación
    useEffect(() => {
        if (!isOpen || !congregacionActiva) {
            setFilas([]);
            return;
        }

        setCargando(true);
        setError('');

        obtenerUsuariosSession(congregacionActiva)
            .then((usuarios) => {
                setFilas(
                    usuarios.map((u) => ({
                        ...u,
                        congregacion: congregacionActiva,
                        contrasena: (u.contrasena || '').toUpperCase(),
                    }))
                );
            })
            .catch((err: any) => {
                setFilas([]);
                setError(err?.message || 'Error al traer los usuarios de la congregación.');
            })
            .finally(() => setCargando(false));
    }, [isOpen, congregacionActiva]);

    if (!isOpen) return null;

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 12);
        setCode(raw.match(/.{1,4}/g)?.join('-') || '');
        if (error) setError('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!congregacionActiva) {
            setError('Selecciona una congregación.');
            return;
        }

        const nombreBuscado = limpiarNombreConAcentos(nombre);
        const match = filas.find(
            (f) => limpiarNombreConAcentos(f.nombre) === nombreBuscado
        );

        if (!match) {
            setError('Nombre no encontrado en esta congregación.');
            return;
        }

        if (match.estado === Datos_User_Session.suspendido) {
            setError('Tu usuario se encuentra suspendido.');
            return;
        }

        if (match.estado !== Datos_User_Session.aprobado) {
            setError('Tu usuario no está autorizado para ingresar.');
            return;
        }

        if (!match.rol || match.rol === Datos_User_Session.user) {
            setError('Tu usuario no tiene permisos para acceder al panel de administración.');
            return;
        }

        if (!match.contrasena || match.contrasena !== code) {
            setError('Contraseña incorrecta.');
            return;
        }

        localStorage.setItem('admin_user', JSON.stringify(match));

        onSubmit?.(match);
        onClose();
        router.push('/admin');
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 text-slate-800 dark:text-white">
                        <div className="p-2 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
                            <KeyRound className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-lg">Ingresar Acceso</h3>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {congregacionActiva ? (
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-200">
                            <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                            <span>Congregación: {congregacionActiva}</span>
                        </div>
                    ) : (
                        <div>
                            <label htmlFor="congregacion-fallback" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                                Congregación
                            </label>
                            <select
                                id="congregacion-fallback"
                                value={congregacionActiva}
                                onChange={(e) => {
                                    setCongregacionActiva(e.target.value);
                                    if (error) setError('');
                                }}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600"
                            >
                                <option value="">Selecciona una congregación...</option>
                                {congregacionesFallback.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <label htmlFor="user-name" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                            Nombre
                        </label>
                        <div className="relative">
                            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                ref={inputRef}
                                id="user-name"
                                type="text"
                                value={nombre}
                                disabled={cargando || !congregacionActiva}
                                onChange={(e) => { setNombre(e.target.value); if (error) setError(''); }}
                                placeholder={cargando ? 'Cargando usuarios...' : 'Ej: Juan Pérez'}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600 disabled:opacity-60"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="access-code" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                            Clave de acceso (12 dígitos)
                        </label>
                        <input
                            id="access-code"
                            type="text"
                            value={code}
                            disabled={cargando || !congregacionActiva}
                            onChange={handleCodeChange}
                            placeholder="TTTT-TTTT-TTTT"
                            maxLength={14}
                            autoComplete="off"
                            className={`w-full text-center font-mono text-ls sm:text-2xl tracking-[0.1em] uppercase py-1.5 px-2 rounded-xl border-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none disabled:opacity-60 ${error ? 'border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600'
                                }`}
                        />
                    </div>

                    {error && <p className="text-xs font-medium text-red-500 text-center">{error}</p>}

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={cargando || !congregacionActiva}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Validar</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}