"use client"

import { Datos_User_Session, DatosUsuarioValidados } from "@/src/hooks/datos"
import {
    obtenerCongregacionesDisponibles,
    obtenerUsuariosSession,
    type UsuarioSession,
} from "@/src/lib/congregacionConfig"
import { useRouter } from "next/navigation"
import { useEffect, useState, type FormEvent } from "react"

type UserValidatorProps = {
    redirectTo?: string
    onValidSubmit?: (datos: DatosUsuarioValidados) => void
}

const inputClass =
    "w-full px-4 py-3 sm:py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#111827] text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all focus:outline-none focus:bg-white dark:focus:bg-[#182030] focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 disabled:opacity-60 disabled:cursor-not-allowed"

const limpiarNombreConAcentos = (texto: string) =>
    texto.replace(/\s+/g, " ").trim().toLowerCase()

export default function UserValidator({
    redirectTo = "/users",
    onValidSubmit,
}: UserValidatorProps) {
    const router = useRouter()

    const [congregaciones, setCongregaciones] = useState<string[]>([])
    const [congregacion, setCongregacion] = useState("")
    const [nombre, setNombre] = useState("")

    const [usuarios, setUsuarios] = useState<UsuarioSession[]>([])
    const [cargandoCong, setCargandoCong] = useState(true)
    const [cargandoUsuarios, setCargandoUsuarios] = useState(false)
    const [error, setError] = useState<string | null>(null)

    // 1. Cargar congregaciones desde Links_Hojas
    useEffect(() => {
        obtenerCongregacionesDisponibles()
            .then(setCongregaciones)
            .catch((err: any) => setError(err.message || "Error al cargar congregaciones."))
            .finally(() => setCargandoCong(false))
    }, [])

    // 2. Cuando elige una congregación, traer User_Session de su tabla_principal
    useEffect(() => {
        if (!congregacion) {
            setUsuarios([])
            return
        }

        setCargandoUsuarios(true)
        setError(null)

        obtenerUsuariosSession(congregacion)
            .then(setUsuarios)
            .catch((err: any) => {
                setUsuarios([])
                setError(err.message || "Error al cargar usuarios.")
            })
            .finally(() => setCargandoUsuarios(false))
    }, [congregacion])

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)

        if (!congregacion) {
            setError("Selecciona una congregación.")
            return
        }
        if (nombre.trim().length < 2) {
            setError("Ingresa al menos 2 caracteres.")
            return
        }

        const nombreBuscado = limpiarNombreConAcentos(nombre)
        const usuario = usuarios.find(
            (u) => limpiarNombreConAcentos(u.nombre) === nombreBuscado
        )

        if (!usuario) {
            setError("El nombre ingresado no está registrado en esta congregación.")
            return
        }

        if (usuario.estado === Datos_User_Session.suspendido) {
            setError("Tu usuario se encuentra suspendido. Contacta a un administrador.")
            return
        }

        if (usuario.estado !== Datos_User_Session.aprobado) {
            setError("Tu usuario no está autorizado para ingresar.")
            return
        }

        const datosValidos: DatosUsuarioValidados = {
            nombre: usuario.nombre,
            congregacion,
        }

        localStorage.setItem("usuarioValidado", JSON.stringify(datosValidos))
        onValidSubmit?.(datosValidos)
        router.push(redirectTo)
    }

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto w-full max-w-md sm:max-w-lg space-y-5 sm:space-y-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#182030] border border-slate-200/90 dark:border-slate-700/80 shadow-xl shadow-slate-900/5 dark:shadow-black/25"
        >
            <div className="space-y-2">
                <label
                    htmlFor="congregacion"
                    className="block text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100"
                >
                    Congregación
                </label>
                <select
                    id="congregacion"
                    value={congregacion}
                    onChange={(e) => setCongregacion(e.target.value)}
                    disabled={cargandoCong}
                    className={inputClass}
                >
                    <option value="">
                        {cargandoCong ? "Cargando congregaciones..." : "Selecciona una congregación"}
                    </option>
                    {congregaciones.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2">
                <label
                    htmlFor="nombre"
                    className="block text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100"
                >
                    Nombre
                </label>
                <input
                    id="nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    disabled={!congregacion || cargandoUsuarios}
                    placeholder={
                        cargandoUsuarios ? "Cargando usuarios..." : "Coloque su nombre"
                    }
                    className={inputClass}
                />
            </div>

            {error && (
                <p className="text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-3.5 py-2.5 rounded-xl">
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={cargandoCong || cargandoUsuarios || !congregacion}
                className="w-full py-3.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-base font-semibold shadow-md shadow-indigo-600/20 hover:shadow-lg hover:shadow-indigo-600/30 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
            >
                Validar y continuar
            </button>
        </form>
    )
}