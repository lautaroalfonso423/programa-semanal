'use client';

import { useGuardiaSesion } from '@/src/hooks/useGuardian';
import UsersView from '@/src/views/UsersView';

export default function Users() {
    const { autorizado } = useGuardiaSesion('requiere_sesion');

    if (!autorizado) return null;

    return <UsersView />;
}
