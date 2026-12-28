'use client';

import { useGuardiaSesion } from '@/src/hooks/useGuardian';
import { TablaPrincipalDocumentacion } from '@/src/components/admin/Documents/TablaPrincipal.tsx/Tabla_Principal';

export default function Admin() {
    const { autorizado } = useGuardiaSesion('requiere_admin');

    if (!autorizado) return null;

    return <TablaPrincipalDocumentacion />;
}
