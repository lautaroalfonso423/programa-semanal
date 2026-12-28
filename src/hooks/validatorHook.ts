import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import { DatosUsuarioValidados } from "./datos"

export type RegistroUsuario = {
    nombre: string
    congregacion: string
    estado: string
}

export type ErroresFormulario = {
    nombre?: string
    congregacion?: string
    submit?: string
}

const normalizar = (valor?: string) =>
    (valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()

function validarCampos(
    nombre: string,
    congregacion: string
): ErroresFormulario {
    const errores: ErroresFormulario = {}

    if (nombre.trim().length < 2) {
        errores.nombre = "Ingresa al menos 2 caracteres."
    }
    if (!congregacion.trim()) {
        errores.congregacion = "Selecciona una congregación."
    }

    return errores
}

export function useUserValidator(
    registros: RegistroUsuario[],
    redirectTo = "/users",
    onValidSubmit?: (datos: DatosUsuarioValidados) => void
) {
    const router = useRouter()

    const [nombre, setNombre] = useState("")
    const [congregacion, setCongregacion] = useState("")
    const [errores, setErrores] = useState<ErroresFormulario>({})

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const nuevosErrores = validarCampos(nombre, congregacion)
        setErrores(nuevosErrores)
        if (Object.keys(nuevosErrores).length > 0) return

        const usuarioEncontrado = registros.find(
            (r) =>
                normalizar(r.nombre) === normalizar(nombre) &&
                normalizar(r.congregacion) === normalizar(congregacion)
        )

        if (!usuarioEncontrado) {
            setErrores({
                submit: "Los datos ingresados no coinciden con ningún usuario registrado.",
            })
            return
        }

        const estado = normalizar(usuarioEncontrado.estado)

        if (estado === "suspendido") {
            setErrores({
                submit: "Tu usuario se encuentra suspendido. Contacta a un administrador.",
            })
            return
        }

        if (estado !== "aprobado") {
            setErrores({
                submit: "Tu usuario no está autorizado para ingresar.",
            })
            return
        }

        const datosValidos: DatosUsuarioValidados = {
            nombre: usuarioEncontrado.nombre.trim(),
            congregacion: usuarioEncontrado.congregacion.trim(),
        }

        localStorage.setItem("usuarioValidado", JSON.stringify(datosValidos))
        onValidSubmit?.(datosValidos)
        router.push(redirectTo)
    }

    return {
        nombre,
        setNombre,
        congregacion,
        setCongregacion,
        errores,
        handleSubmit,
    }
}