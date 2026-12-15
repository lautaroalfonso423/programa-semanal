'use client';

import { useState } from 'react';
import {
    Calendar,
    BookOpen,
    X,
    PanelLeftOpen,
    CalendarDays,
    UserCircle2,
    Map,
} from 'lucide-react';
import SalidasVista from '../components/Predicacion/salidasVista';
import Carritos from '../components/Predicacion/carritos';
import EntreSemana from '../components/Reunion/entre-semana';
import FinDeSemana from '../components/Reunion/fin-semana';
import Asignaciones from '../components/Reunion/asignaciones';
import FechasEventos from '../components/Reunion/eventos';
import { BotonMenuSidebar } from '../components/Home/BotonMenu';
import { CodeModal } from '../components/Home/ModalAdmin';

type VistaPredicacion = 'salidas' | 'carrito';
type VistaReunion = 'entre_semana' | 'fin_semana' | 'fecha_eventos' | 'asignaciones';

const TITULOS_PREDICACION: Record<VistaPredicacion, string> = {
    salidas: 'Salidas de Predicación',
    carrito: 'Carrito de Predicación',
};

const TITULOS_REUNION: Record<VistaReunion, string> = {
    entre_semana: 'Reunión Entre Semana',
    fin_semana: 'Reunión de Fin de Semana',
    fecha_eventos: 'Fecha de Eventos',
    asignaciones: 'Asignaciones',
};

export default function UsersView() {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'reading' | 'tasks'>('reading');
    const [vistaPredi, setVistaPredi] = useState<VistaPredicacion | null>('salidas');
    const [vistaReu, setVistaReu] = useState<VistaReunion | null>(null);

    const seleccionarPredicacion = (opcion: VistaPredicacion) => {
        setVistaPredi(opcion);
        setVistaReu(null);
        setIsPanelOpen(false);
    };

    const seleccionarReunion = (opcion: VistaReunion) => {
        setVistaReu(opcion);
        setVistaPredi(null);
        setIsPanelOpen(false);
    };

    const tituloActual = vistaPredi
        ? TITULOS_PREDICACION[vistaPredi]
        : vistaReu
            ? TITULOS_REUNION[vistaReu]
            : 'Inicio';

    const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);

    const handleCodeSubmit = () => {
        console.log('Código ingresado:');
        // Aquí pones tu lógica para verificar el código (ej. llamada a tu API)
    };

    return (
        <div className="dark min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 flex overflow-x-hidden font-sans relative text-base">
            {isPanelOpen && (
                <div
                    onClick={() => setIsPanelOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
                />
            )}

            <aside
                className={`
          fixed top-0 left-0 h-full z-50
          w-[290px] sm:w-[330px] lg:w-[360px]
          bg-white dark:bg-zinc-900
          border-r border-slate-200 dark:border-zinc-800
          shadow-2xl
          transform transition-transform duration-300 ease-in-out flex flex-col
          ${isPanelOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
            >
                <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between bg-slate-50/50 dark:bg-zinc-900/80">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
                            <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-zinc-100">
                                Programas Semanales
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-zinc-400">Cong. Sur Barranqueras</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsPanelOpen(false)}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        title="Cerrar Panel"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex border-b border-slate-200 dark:border-zinc-800 px-3 pt-2 gap-1 bg-slate-50/30 dark:bg-zinc-900/50">
                    <button
                        type="button"
                        onClick={() => setActiveTab('reading')}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-t-lg transition-colors flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${activeTab === 'reading'
                            ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-white dark:bg-zinc-800/80'
                            : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-zinc-200'
                            }`}
                    >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>Predicación</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('tasks')}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-t-lg transition-colors flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${activeTab === 'tasks'
                            ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-white dark:bg-zinc-800/80'
                            : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-zinc-400 dark:hover:text-zinc-200'
                            }`}
                    >
                        <UserCircle2 className="w-4 h-4 shrink-0" />
                        <span>Reunión</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                    {activeTab === 'reading' ? (
                        <>
                            <BotonMenuSidebar
                                label="Casa en casa"
                                icon={<BookOpen className="w-5 h-5 shrink-0" />}
                                activo={vistaPredi === 'salidas'}
                                onClick={() => seleccionarPredicacion('salidas')}
                            />
                            <BotonMenuSidebar
                                label="Carritos"
                                icon={<Calendar className="w-5 h-5 shrink-0" />}
                                activo={vistaPredi === 'carrito'}
                                onClick={() => seleccionarPredicacion('carrito')}
                            />
                        </>
                    ) : (
                        <>
                            <BotonMenuSidebar
                                label="Entre Semana"
                                icon={<BookOpen className="w-5 h-5 shrink-0" />}
                                activo={vistaReu === 'entre_semana'}
                                onClick={() => seleccionarReunion('entre_semana')}
                            />
                            <BotonMenuSidebar
                                label="Fin de Semana"
                                icon={<CalendarDays className="w-5 h-5 shrink-0" />}
                                activo={vistaReu === 'fin_semana'}
                                onClick={() => seleccionarReunion('fin_semana')}
                            />
                            <BotonMenuSidebar
                                label="Asignaciones"
                                icon={<UserCircle2 className="w-5 h-5 shrink-0" />}
                                activo={vistaReu === 'asignaciones'}
                                onClick={() => seleccionarReunion('asignaciones')}
                            />
                            <BotonMenuSidebar
                                label="Fechas de Eventos"
                                icon={<CalendarDays className="w-5 h-5 shrink-0" />}
                                activo={vistaReu === 'fecha_eventos'}
                                onClick={() => seleccionarReunion('fecha_eventos')}
                            />
                        </>
                    )}
                </div>

                <div className="p-4 border-t border-slate-200 dark:border-zinc-800 text-center text-xs text-slate-400 dark:text-zinc-500">
                    Cong. Sur Barranqueras • Edición 2026
                </div>
            </aside>

            <main
                className={`
          flex-1 min-h-screen transition-all duration-300 w-full
          ${isPanelOpen ? 'lg:pl-[360px]' : 'pl-0'}
        `}
            >
                <header
                    className={`
            fixed top-0 right-0 z-30 transition-all duration-300
            ${isPanelOpen ? 'left-0 lg:left-[360px]' : 'left-0'}
            bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md
            border-b border-slate-200 dark:border-zinc-800
            px-4 py-3 flex items-center gap-3 shadow-sm
          `}
                >
                    {!isPanelOpen && (
                        <button
                            type="button"
                            onClick={() => setIsPanelOpen(true)}
                            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all flex items-center gap-2 text-ls sm:text-base font-semibold shadow-sm shrink-0 cursor-pointer"
                            title="Abrir Panel"
                        >
                            <PanelLeftOpen className="w-5 h-5 shrink-0" />
                            <span>Menu</span>
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={() => setIsCodeModalOpen(true)}
                        className="ml-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 dark:bg-zinc-800 dark:text-slate-200 dark:hover:bg-indigo-500/20 dark:hover:text-indigo-400 border border-slate-200/80 dark:border-zinc-700/80 transition-all shrink-0 cursor-pointer"
                        title="Ingresar con código"
                    >
                        <span className="hidden sm:inline text-sm font-medium">Ingresar código</span>
                        <UserCircle2 className="w-5 h-5 shrink-0" />
                    </button>
                </header>

                {/* Modal independiente */}
                <CodeModal
                    isOpen={isCodeModalOpen}
                    onClose={() => setIsCodeModalOpen(false)}
                    onSubmit={handleCodeSubmit}
                />

                <div className="w-full pt-20 pb-10">
                    {vistaPredi === 'salidas' && <SalidasVista />}
                    {vistaPredi === 'carrito' && (
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
                            <Carritos />
                        </div>
                    )}

                    {vistaReu === 'entre_semana' && <EntreSemana />}
                    {vistaReu === 'fin_semana' && <FinDeSemana />}
                    {vistaReu === 'fecha_eventos' && <FechasEventos />}
                    {vistaReu === 'asignaciones' && <Asignaciones />}

                    {!vistaPredi && !vistaReu && (
                        <div className="flex items-center justify-center min-h-[60vh] text-slate-400 dark:text-zinc-500 text-base sm:text-lg px-4 text-center">
                            Selecciona una opción del panel para comenzar.
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
