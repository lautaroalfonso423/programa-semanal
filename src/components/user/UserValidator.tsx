"use client"

import { DatosUsuarioValidados, NOMBRAMIENTOS } from "@/src/hooks/datos"
import { RegistroUsuario, useUserValidator } from "@/src/hooks/validatorHook"
import { useEffect, useMemo, useState } from "react"

type UserValidatorProps = {
    redirectTo?: string
    onValidSubmit?: (datos: DatosUsuarioValidados) => void
}

const SHEET_URL =
    "https://opensheet.elk.sh/1CrNZpNK70oA4Ce5KJFB6FAMmk-nuaAEbbM7AdSW4zL4/User_Session"

const inputClass =
    "w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#182030] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"

export default function UserValidator({
    redirectTo = "/users",
    onValidSubmit,
}: UserValidatorProps) {
    const [registros, setRegistros] = useState<RegistroUsuario[]>([])
    const [cargando, setCargando] = useState(true)
    const [errorCarga, setErrorCarga] = useState<string | null>(null)

    useEffect(() => {
        const cargar = async () => {
            try {
                const res = await fetch(SHEET_URL)
                if (!res.ok) throw new Error("No se pudieron cargar los datos.")

                const data: Record<string, unknown>[] = await res.json()
                const limpios: RegistroUsuario[] = data.map((fila) => ({
                    nombre: String(fila.nombre ?? fila.Nombre ?? "").trim(),
                    congregacion: String(
                        fila.congregacion ?? fila.Congregacion ?? fila.Congregación ?? ""
                    ).trim(),
                    nombramiento: String(
                        fila.nombramiento ?? fila.Nombramiento ?? ""
                    ).trim(),
                    estado: String(fila.estado ?? fila.Estado ?? "").trim(),
                }))

                setRegistros(limpios.filter((r) => Boolean(r.congregacion)))
            } catch (err: any) {
                setErrorCarga(err.message || "Error al cargar los datos.")
            } finally {
                setCargando(false)
            }
        }

        cargar()
    }, [])

    const congregaciones = useMemo(
        () => Array.from(new Set(registros.map((r) => r.congregacion))),
        [registros]
    )

    const {
        nombre,
        setNombre,
        congregacion,
        setCongregacion,
        nombramiento,
        setNombramiento,
        errores,
        handleSubmit,
    } = useUserValidator(registros, redirectTo, onValidSubmit)

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto space-y-4 max-w-md w-full p-5 rounded-2xl bg-white dark:bg-[#182030] border border-slate-200 dark:border-slate-800 shadow-sm"
        >
            <div className="space-y-1">
                <label
                    htmlFor="nombre"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                    Nombre
                </label>
                <input
                    id="nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Juan Pérez"
                    className={inputClass}
                />
                {errores.nombre && (
                    <p className="text-xs font-medium text-red-500">{errores.nombre}</p>
                )}
            </div>

            <div className="space-y-1">
                <label
                    htmlFor="congregacion"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                    Congregación
                </label>
                <select
                    id="congregacion"
                    value={congregacion}
                    onChange={(e) => setCongregacion(e.target.value)}
                    disabled={cargando}
                    className={inputClass}
                >
                    <option value="">
                        {cargando ? "Cargando congregaciones..." : "Selecciona una congregación"}
                    </option>
                    {congregaciones.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
                {errorCarga && (
                    <p className="text-xs font-medium text-red-500">{errorCarga}</p>
                )}
                {errores.congregacion && (
                    <p className="text-xs font-medium text-red-500">
                        {errores.congregacion}
                    </p>
                )}
            </div>

            <div className="space-y-1">
                <label
                    htmlFor="nombramiento"
                    className="block text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                    Nombramiento
                </label>
                <select
                    id="nombramiento"
                    value={nombramiento}
                    onChange={(e) => setNombramiento(e.target.value)}
                    className={inputClass}
                >
                    <option value="">Selecciona un nombramiento</option>
                    {NOMBRAMIENTOS.map((opcion) => (
                        <option key={opcion} value={opcion}>
                            {opcion}
                        </option>
                    ))}
                </select>
                {errores.nombramiento && (
                    <p className="text-xs font-medium text-red-500">
                        {errores.nombramiento}
                    </p>
                )}
            </div>

            {errores.submit && (
                <p className="text-xs font-medium text-red-500">{errores.submit}</p>
            )}

            <button
                type="submit"
                disabled={cargando || Boolean(errorCarga)}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
                Validar y continuar
            </button>
        </form>
    )
}
