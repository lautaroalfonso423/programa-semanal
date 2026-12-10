export function BotonMenuSidebar({
  label,
  icon,
  activo,
  onClick,
}: {
  label: string
  icon: React.ReactNode
  activo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full py-3.5 px-4 rounded-lg text-base font-semibold transition-all flex items-center gap-3 border-l-4 cursor-pointer ${
        activo
          ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300"
          : "border-slate-300 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-800/40 text-slate-600 dark:text-zinc-300 hover:border-indigo-500 hover:bg-slate-100 dark:hover:bg-zinc-800"
      }`}
    >
      {icon}
      <span className="flex-1 text-left">{label}</span>
      <span className="text-sm opacity-60">→</span>
    </button>
  )
}