'use client';

import { useGuardiaSesion } from '@/src/hooks/useGuardian';
import { SalidasCarritosDocumentacion } from '@/src/components/admin/Documents/Predicacion/Salidas-carritos';

export default function SalidaCarrito() {
    const { autorizado } = useGuardiaSesion('requiere_admin');

    if (!autorizado) return null;

    return <SalidasCarritosDocumentacion/>
}
