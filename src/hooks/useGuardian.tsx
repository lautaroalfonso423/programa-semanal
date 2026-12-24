'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DatosUsuarioValidados } from './datos';

const STORAGE_KEY = 'usuarioValidado';
const ADMIN_STORAGE_KEY = 'admin_user';

export function leerUsuarioLocalStorage(): DatosUsuarioValidados | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as DatosUsuarioValidados) : null;
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }
}

export function useGuardiaSesion(
    modo: 'requiere_sesion' | 'redirige_si_existe' | 'requiere_admin'
) {
    const router = useRouter();
    const [autorizado, setAutorizado] = useState(false);

    useEffect(() => {
        if (modo === 'requiere_admin') {
            try {
                const rawAdmin = localStorage.getItem(ADMIN_STORAGE_KEY);
                if (!rawAdmin) {
                    router.replace('/users');
                    return;
                }
                const admin = JSON.parse(rawAdmin) as { rol?: string };
                const rol = (admin.rol || '').trim().toLowerCase();

                if (!rol || rol === 'user') {
                    router.replace('/users');
                    return;
                }
                setAutorizado(true);
            } catch {
                localStorage.removeItem(ADMIN_STORAGE_KEY);
                router.replace('/users');
            }
            return;
        }

        const usuario = leerUsuarioLocalStorage();

        if (modo === 'requiere_sesion') {
            if (!usuario) {
                router.replace('/');
                return;
            }
            setAutorizado(true);
        } else {
            if (usuario) {
                router.replace('/users');
                return;
            }
            setAutorizado(true);
        }
    }, [modo, router]);

    return { autorizado };
}
