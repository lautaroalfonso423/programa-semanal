'use client';

import { useState, useEffect } from 'react';
import {
    ShieldCheck,
    Search,
    X,
    PanelLeftOpen,
    Home,
    BookOpen,
    ShoppingCart,
    Calendar,
    CalendarDays,
    UserCheck,
    FileText,
    BarChart3,
    Table2,
    LogOut,
    UserCog,
} from 'lucide-react';
import { VistaInicioAdmin } from '../components/admin/TablaInicio';

export type RolAdmin = 'admin' | 'informes' | 'predicacion' | 'reuniones';

export type SeccionId =
    | 'inicio'
    | 'predi_casa'
    | 'predi_carritos'
    | 'reu_asignaciones'
    | 'reu_programa'
    | 'informes'
    | 'control_tablas'
    | "control_usuarios";

interface ItemMenu {
    id: SeccionId;
    label: string;
    descripcion: string;
    categoria?: 'Predicación' | 'Reuniones';
    rolesPermitidos: RolAdmin[];
    icon: React.ReactNode;
}

const ITEMS_ADMIN: ItemMenu[] = [
    // Ítem suelto (sin categoría)
    {
        id: 'inicio',
        label: 'Tabla Inicio',
        descripcion: 'Vista principal y resumen general del panel.',
        rolesPermitidos: ['admin', 'informes', 'predicacion', 'reuniones'],
        icon: <Home className="w-5 h-5 shrink-0" />,
    },
    {
        id: 'control_usuarios',
        label: 'Control de Roles',
        descripcion: 'Administra a los usuarios.',
        rolesPermitidos: ['admin',],
        icon: <UserCog className="w-5 h-5 shrink-0" />,
    },

    // Ítem suelto exclusivo del Administrador principal
    {
        id: 'control_tablas',
        label: 'Control de Tablas y Hojas de Excel',
        descripcion: 'Administración de enlaces, hojas y permisos globales.',
        rolesPermitidos: ['admin'],
        icon: <Table2 className="w-5 h-5 shrink-0" />,
    },




    // Categoría: Predicación (2 datos)
    {
        id: 'predi_casa',
        label: 'Salidas de Predicación',
        descripcion: 'Gestión de grupos y horarios casa en casa.',
        categoria: 'Predicación',
        rolesPermitidos: ['admin', 'predicacion'],
        icon: <BookOpen className="w-5 h-5 shrink-0" />,
    },
    {
        id: 'predi_carritos',
        label: 'Carritos',
        descripcion: 'Turnos y puntos de exhibidores públicos.',
        categoria: 'Predicación',
        rolesPermitidos: ['admin', 'predicacion'],
        icon: <ShoppingCart className="w-5 h-5 shrink-0" />,
    },

    // Categoría: Reuniones (2 datos: Asignaciones + otro)
    {
        id: 'reu_asignaciones',
        label: 'Asignaciones',
        descripcion: 'Participantes y responsabilidades de reunión.',
        categoria: 'Reuniones',
        rolesPermitidos: ['admin', 'reuniones'],
        icon: <UserCheck className="w-5 h-5 shrink-0" />,
    },
    {
        id: 'reu_programa',
        label: 'Programa Semanal',
        descripcion: 'Bosquejos y horarios entre semana y fin de semana.',
        categoria: 'Reuniones',
        rolesPermitidos: ['admin', 'reuniones'],
        icon: <CalendarDays className="w-5 h-5 shrink-0" />,
    },

    // Ítem suelto (sin categoría)
    {
        id: 'informes',
        label: 'Informes',
        descripcion: 'Carga y revisión de informes mensuales.',
        rolesPermitidos: ['admin', 'informes'],
        icon: <BarChart3 className="w-5 h-5 shrink-0" />,
    },

];

const ROLES_DISPONIBLES: { id: RolAdmin; label: string }[] = [
    { id: 'admin', label: 'Admin (Control Total)' },
    { id: 'predicacion', label: 'Predicación' },
    { id: 'reuniones', label: 'Reuniones' },
    { id: 'informes', label: 'Informes' },
];

interface AdminViewProps {
    usuario?: {
        nombre: string;
        congregacion: string;
        rol?: string;
    } | null;
    onSalirAdmin?: () => void;
}

function normalizarRol(rolRaw?: string): RolAdmin {
    const r = (rolRaw || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

    if (r.includes('predi')) return 'predicacion';
    if (r.includes('reu')) return 'reuniones';
    if (r.includes('informe')) return 'informes';
    return 'admin';
}

export default function AdminView({ usuario: usuarioProp, onSalirAdmin }: AdminViewProps) {
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [busqueda, setBusqueda] = useState('');
    const [usuarioStorage, setUsuarioStorage] = useState<AdminViewProps['usuario']>(null);
    const [rolActivo, setRolActivo] = useState<RolAdmin>('admin');
    const [seccionActiva, setSeccionActiva] = useState<SeccionId>('inicio');

    const usuario = usuarioProp || usuarioStorage;

    // Leer usuario guardado desde el modal si existe
    useEffect(() => {
        if (usuarioProp) {
            setRolActivo(normalizarRol(usuarioProp.rol));
            return;
        }
        try {
            const raw = localStorage.getItem('admin_user');
            if (raw) {
                const parsed = JSON.parse(raw);
                setUsuarioStorage(parsed);
                setRolActivo(normalizarRol(parsed.rol));
            }
        } catch {
            // Ignorar si no hay sesión en storage
        }
    }, [usuarioProp]);

    // Filtrar primero por rol y luego por buscador
    const itemsVisibles = ITEMS_ADMIN.filter((item) => {
        const tienePermiso = item.rolesPermitidos.includes(rolActivo);
        if (!tienePermiso) return false;

        const q = busqueda.trim().toLowerCase();
        if (!q) return true;

        return (
            item.label.toLowerCase().includes(q) ||
            item.descripcion.toLowerCase().includes(q) ||
            (item.categoria || '').toLowerCase().includes(q)
        );
    });

    // Si al cambiar de rol la sección actual ya no es visible, volver a 'inicio'
    useEffect(() => {
        const sigueVisible = itemsVisibles.some((i) => i.id === seccionActiva);
        if (!sigueVisible) {
            setSeccionActiva('inicio');
        }
    }, [rolActivo, itemsVisibles, seccionActiva]);

    const itemActual =
        itemsVisibles.find((i) => i.id === seccionActiva) || ITEMS_ADMIN[0];

    // Agrupar respetando orden: sueltos sin categoría, y categorías con 2 ítems agrupadas
    const bloquesMenu: Array<
        | { tipo: 'suelto'; item: ItemMenu }
        | { tipo: 'categoria'; nombre: string; items: ItemMenu[] }
    > = [];

    for (const item of itemsVisibles) {
        if (!item.categoria) {
            bloquesMenu.push({ tipo: 'suelto', item });
        } else {
            const existente = bloquesMenu.find(
                (b) => b.tipo === 'categoria' && b.nombre === item.categoria
            );
            if (existente && existente.tipo === 'categoria') {
                existente.items.push(item);
            } else {
                bloquesMenu.push({
                    tipo: 'categoria',
                    nombre: item.categoria,
                    items: [item],
                });
            }
        }
    }

    const renderBotonItem = (item: ItemMenu) => {
        const activa = seccionActiva === item.id;
        return (
            <button
                key={item.id}
                type="button"
                onClick={() => {
                    setSeccionActiva(item.id);
                    setIsPanelOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-3 cursor-pointer border ${activa
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700 border-slate-200/70 dark:bg-zinc-800/60 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700/60'
                    }`}
            >
                {item.icon}
                <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{item.label}</p>
                    <p
                        className={`text-xs truncate ${activa
                            ? 'text-indigo-100'
                            : 'text-slate-500 dark:text-zinc-400'
                            }`}
                    >
                        {item.descripcion}
                    </p>
                </div>
            </button>
        );
    };

    return (
        <div className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300 flex overflow-x-hidden font-sans relative text-base">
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
                {/* Cabecera del panel */}
                <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between bg-slate-50/50 dark:bg-zinc-900/80">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-zinc-100">
                                Panel Admin
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-zinc-400">
                                {usuario?.congregacion || 'Cong. Sur Barranqueras'}
                            </p>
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

                {/* Selector de Roles (antes de las categorías) */}
                <div className="p-3.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/40 dark:bg-zinc-900/60 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                        <UserCog className="w-3.5 h-3.5" />
                        <span>Rol activo</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                        {ROLES_DISPONIBLES.map((r) => {
                            const seleccionado = rolActivo === r.id;
                            return (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => setRolActivo(r.id)}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${seleccionado
                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                                        : 'bg-white dark:bg-zinc-950 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-700 hover:border-indigo-400'
                                        }`}
                                >
                                    {r.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Buscador */}
                <div className="p-3.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-50/30 dark:bg-zinc-900/50">
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar tabla o sección..."
                            className="w-full pl-9 pr-8 py-2 text-sm rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-indigo-600"
                        />
                        {busqueda && (
                            <button
                                type="button"
                                onClick={() => setBusqueda('')}
                                className="text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                                title="Limpiar búsqueda"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Lista de Categorías e Ítems sueltos */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {bloquesMenu.length === 0 ? (
                        <p className="text-center text-sm text-slate-400 dark:text-zinc-500 py-8">
                            No hay coincidencias para &ldquo;{busqueda}&rdquo;.
                        </p>
                    ) : (
                        bloquesMenu.map((bloque, idx) =>
                            bloque.tipo === 'suelto' ? (
                                <div key={bloque.item.id}>{renderBotonItem(bloque.item)}</div>
                            ) : (
                                <div key={`${bloque.nombre}-${idx}`} className="space-y-2">
                                    <p className="px-1 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                                        {bloque.nombre}
                                    </p>
                                    <div className="space-y-2">
                                        {bloque.items.map((subItem) => renderBotonItem(subItem))}
                                    </div>
                                </div>
                            )
                        )
                    )}
                </div>

                <div className="p-4 border-t border-slate-200 dark:border-zinc-800 text-center text-xs text-slate-400 dark:text-zinc-500">
                    Modo Admin • Cong. Sur Barranqueras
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
                            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all flex items-center gap-2 text-sm sm:text-base font-semibold shadow-sm shrink-0 cursor-pointer"
                            title="Abrir Panel"
                        >
                            <PanelLeftOpen className="w-5 h-5 shrink-0" />
                            <span>Menu</span>
                        </button>
                    )}

                    <div className="flex items-center gap-2 min-w-0">
                        {itemActual.categoria && (
                            <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                                {itemActual.categoria}
                            </span>
                        )}
                        <span className="font-bold text-sm sm:text-base text-slate-800 dark:text-zinc-100 truncate">
                            {itemActual.label}
                        </span>
                    </div>

                    {onSalirAdmin && (
                        <button
                            type="button"
                            onClick={onSalirAdmin}
                            className="ml-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-red-500/20 dark:hover:text-red-400 border border-slate-200/80 dark:border-zinc-700/80 transition-all shrink-0 cursor-pointer"
                            title="Salir del modo Admin"
                        >
                            <LogOut className="w-4 h-4 shrink-0" />
                            <span className="hidden sm:inline text-sm font-medium">Salir</span>
                        </button>
                    )}
                </header>

                <div className="w-full max-w-5xl mx-auto pt-24 pb-10 px-4 sm:px-6">
                    <div>
                        {seccionActiva === 'inicio' && <VistaInicioAdmin />}
                        {seccionActiva === 'predi_casa' && 'Contenido de Salidas de Predicación'}
                        {seccionActiva === 'predi_carritos' && 'Contenido de Carritos'}
                        {seccionActiva === 'reu_asignaciones' && 'Contenido de Asignaciones'}
                        {seccionActiva === 'reu_programa' && 'Contenido de Programa Semanal'}
                        {seccionActiva === 'informes' && 'Contenido de Informes'}
                        {seccionActiva === 'control_tablas' &&
                            'Contenido exclusivo de Admin: Control de Datos y Hojas de Excel'}
                    </div>
                </div>
            </main >
        </div >
    );
}
