'use client';

import { useEffect, useState } from 'react';
import { DatosUsuarioValidados } from './datos';

const STORAGE_KEY = 'usuarioValidado';

export function useUsuarioGuardado() {
    const [usuario, setUsuario] = useState<DatosUsuarioValidados | null>(null);
    const [cargado, setCargado] = useState(false);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                setUsuario(JSON.parse(raw) as DatosUsuarioValidados);
            }
        } catch {
            localStorage.removeItem(STORAGE_KEY);
        } finally {
            setCargado(true);
        }
    }, []);

    const guardarUsuario = (datos: DatosUsuarioValidados) => {
        setUsuario(datos);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    };

    const cerrarSesion = () => {
        setUsuario(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    return { usuario, cargado, guardarUsuario, cerrarSesion };
}
