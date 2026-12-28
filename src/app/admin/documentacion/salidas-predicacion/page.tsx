'use client';

import { useState } from 'react';
import { Database, Users, MapPin } from 'lucide-react';
import { useGuardiaSesion } from '@/src/hooks/useGuardian';
import { SalidasCongregacionalDocumentacion } from '@/src/components/admin/Documents/Predicacion/Salidas-Predi/Tabla_General';
import { SalidasGrupalesDocumentacion } from '@/src/components/admin/Documents/Predicacion/Salidas-Predi/Tabla_Grupal';
import { TerritoriosDocumentacion } from '@/src/components/admin/Documents/Predicacion/Salidas-Predi/Territorios';

type PestanaTabla = 'general' | 'grupal' | 'territorios';

const PESTAÑAS_TABLAS: {
    id: PestanaTabla;
    label: string;
    subtitulo: string;
    icon: typeof Database;
}[] = [
    {
        id: 'general',
        label: 'Tabla_General',
        subtitulo: 'Salidas congregacionales',
        icon: Database,
    },
    {
        id: 'grupal',
        label: 'Tabla_Grupal',
        subtitulo: 'Salidas grupales',
        icon: Users,
    },
    {
        id: 'territorios',
        label: 'Territorios',
        subtitulo: 'Registro de avances',
        icon: MapPin,
    },
];

export default function SalidaPredi() {
    const { autorizado } = useGuardiaSesion('requiere_admin');
    const [tablaActiva, setTablaActiva] = useState<PestanaTabla>('general');

    if (!autorizado) return null;

    return (
        <div className="max-w-5xl mx-auto space-y-6 px-3 sm:px-4 py-4">
            {/* Selector compacto para cambiar de documentación */}
            <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-3 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="tablist" aria-label="Seleccionar documentación de tabla">
                    {PESTAÑAS_TABLAS.map((tab) => {
                        const Icon = tab.icon;
                        const activa = tablaActiva === tab.id;

                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={activa}
                                onClick={() => setTablaActiva(tab.id)}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                                    activa
                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                                        : 'bg-slate-50 dark:bg-zinc-950/60 text-slate-700 dark:text-zinc-300 border-slate-200/80 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800/70'
                                }`}
                            >
                                <Icon
                                    className={`w-4 h-4 shrink-0 ${
                                        activa ? 'text-white' : 'text-indigo-500'
                                    }`}
                                />
                                <div className="min-w-0">
                                    <div className="text-xs sm:text-sm font-bold font-mono truncate">
                                        {tab.label}
                                    </div>
                                    <div
                                        className={`text-[11px] truncate ${
                                            activa
                                                ? 'text-indigo-100'
                                                : 'text-slate-500 dark:text-zinc-400'
                                        }`}
                                    >
                                        {tab.subtitulo}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Contenido de la documentación seleccionada */}
            <div>
                {tablaActiva === 'general' && <SalidasCongregacionalDocumentacion />}
                {tablaActiva === 'grupal' && <SalidasGrupalesDocumentacion />}
                {tablaActiva === 'territorios' && <TerritoriosDocumentacion />}
            </div>
        </div>
    );
}