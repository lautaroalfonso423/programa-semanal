'use client';

import AdminView from '@/src/views/AdminView';
import { useGuardiaSesion } from '@/src/hooks/useGuardian';

export default function Admin() {
    const { autorizado } = useGuardiaSesion('requiere_admin');

    if (!autorizado) return null;

    return <AdminView />;
}
