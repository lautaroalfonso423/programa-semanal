'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, KeyRound, CheckCircle2, User, Building2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const SHEET_URL =
    'https://opensheet.elk.sh/1CrNZpNK70oA4Ce5KJFB6FAMmk-nuaAEbbM7AdSW4zL4/Admin_Session';

interface Fila {
    congregacion: string;
    codigo: string;
    nombre: string;
    rol: string;
}

interface CodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (usuario: Fila) => void;
}

export function CodeModal({ isOpen, onClose, onSubmit }: CodeModalProps) {
    const router = useRouter();
    const [filas, setFilas] = useState<Fila[]>([]);
    const [congregaciones, setCongregaciones] = useState<string[]>([]);
    const [nombre, setNombre] = useState('');
    const [congregacion, setCongregacion] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        setNombre('');
        setCongregacion('');
        setCode('');
        setError('');
        setTimeout(() => inputRef.current?.focus(), 100);

        fetch(SHEET_URL)
            .then((r) => r.json())
            .then((data: Fila[]) => {
                const limpias = (Array.isArray(data) ? data : []).map((row) => ({
                    congregacion: (row.congregacion || '').trim(),
                    codigo: (row.codigo || '').trim().toUpperCase(),
                    nombre: (row.nombre || '').trim(),
                    rol: (row.rol || '').trim(),
                }));
                setFilas(limpias);
                setCongregaciones([...new Set(limpias.map((x) => x.congregacion).filter(Boolean))]);
            })
            .catch(() => setError('Error al traer los datos'));
    }, [isOpen]);

    if (!isOpen) return null;

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 12);
        setCode(raw.match(/.{1,4}/g)?.join('-') || '');
        if (error) setError('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const match = filas.find(
            (f) =>
                f.congregacion === congregacion &&
                f.codigo === code &&
                f.nombre.toLowerCase() === nombre.trim().toLowerCase()
        );
        if (!match) {
            setError('Datos incorrectos');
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
                                onChange={(e) => { setNombre(e.target.value); if (error) setError(''); }}
                                placeholder="Ej: Juan Pérez"
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="congregacion-select" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                            Congregación
                        </label>
                        <div className="relative">
                            <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                                id="congregacion-select"
                                value={congregacion}
                                onChange={(e) => { setCongregacion(e.target.value); if (error) setError(''); }}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600 cursor-pointer"
                            >
                                <option value="" disabled>Selecciona una congregación...</option>
                                {congregaciones.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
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
                            onChange={handleCodeChange}
                            placeholder="TTTT-TTTT-TTTT"
                            maxLength={14}
                            autoComplete="off"
                            className={`w-full text-center font-mono text-ls sm:text-2xl tracking-[0.1em] uppercase py-1.5 px-2 rounded-xl border-2 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none ${error ? 'border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600'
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
                            className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer"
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
