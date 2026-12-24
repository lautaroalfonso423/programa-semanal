'use client';

import UserValidator from '../components/user/UserValidator';
import { useGuardiaSesion } from '../hooks/useGuardian';

export default function Home() {
    const { autorizado } = useGuardiaSesion('redirige_si_existe');

    if (!autorizado) return null;

    return (
        <main className="min-h-dvh w-full flex items-center justify-center p-4">
            <UserValidator redirectTo="/users" />
        </main>
    );
}
