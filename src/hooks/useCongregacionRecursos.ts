'use client';

import { useEffect, useState } from 'react';
import {
    obtenerRecursosCongregacion,
    RecursosPorCongregacion,
} from '@/src/lib/congregacionConfig';
import { useUsuarioGuardado } from './useUsuarioGuardado';

export function useCongregacionRecursos() {
    const { usuario, cargado: usuarioCargado } = useUsuarioGuardado();
    const [recursos, setRecursos] = useState<RecursosPorCongregacion>({});
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!usuarioCargado) return;

        if (!usuario?.congregacion) {
            setCargando(false);
            return;
        }

        const cargar = async () => {
            try {
                setCargando(true);
                setError(null);
                const data = await obtenerRecursosCongregacion(usuario.congregacion);
                setRecursos(data);
            } catch (err: any) {
                setError(err.message || 'Error al cargar los recursos de la congregación.');
            } finally {
                setCargando(false);
            }
        };

        cargar();
    }, [usuario?.congregacion, usuarioCargado]);

    return {
        recursos,
        mapa: recursos.mapa_territorio ?? null,
        cargando,
        error,
    };
}
