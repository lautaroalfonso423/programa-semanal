'use client';

import { PanelLeftOpen, UserCircle2 } from 'lucide-react';
import { DatosUsuarioValidados } from '@/src/hooks/datos';

type HeaderUsuarioProps = {
    isPanelOpen: boolean;
    usuario: DatosUsuarioValidados | null;
    onOpenPanel: () => void;
    onOpenCodeModal: () => void;
};

export function HeaderUsuario({
    isPanelOpen,
    usuario,
    onOpenPanel,
    onOpenCodeModal,
}: HeaderUsuarioProps) {
    return (
        <header
            className={`
        fixed top-0 right-0 z-30 transition-all duration-300
        ${isPanelOpen ? 'left-0 lg:left-[360px]' : 'left-0'}
        bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md
        border-b border-slate-200 dark:border-zinc-800
        px-4 py-3 flex items-center justify-between gap-3 shadow-sm
      `}
        >
            <div className="flex items-center gap-3 min-w-0">
                {!isPanelOpen && (
                    <button
                        type="button"
                        onClick={onOpenPanel}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all flex items-center gap-2 text-sm sm:text-base font-semibold shadow-sm shrink-0 cursor-pointer"
                        title="Abrir Panel"
                    >
                        <PanelLeftOpen className="w-5 h-5 shrink-0" />
                        <span>Menu</span>
                    </button>
                )}

                {usuario && (
                    <div className="truncate text-sm">
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                            {usuario.nombre}
                        </span>
                        <span className="hidden sm:inline text-xs text-slate-500 dark:text-zinc-400 ml-2">
                            • {usuario.congregacion}
                        </span>
                    </div>
                )}
            </div>

            <button
                type="button"
                onClick={onOpenCodeModal}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 dark:bg-zinc-800 dark:text-slate-200 dark:hover:bg-indigo-500/20 dark:hover:text-indigo-400 border border-slate-200/80 dark:border-zinc-700/80 transition-all shrink-0 cursor-pointer"
                title="Ingresar con código"
            >
                <span className="hidden sm:inline text-sm font-medium">Ingresar código</span>
                <UserCircle2 className="w-5 h-5 shrink-0" />
            </button>
        </header>
    );
}
