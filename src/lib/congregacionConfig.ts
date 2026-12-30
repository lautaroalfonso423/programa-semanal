import { Datos_User_Session } from "../hooks/datos";

export const LINKS_HOJAS_URL =
    "https://opensheet.elk.sh/1CrNZpNK70oA4Ce5KJFB6FAMmk-nuaAEbbM7AdSW4zL4/Links_Hojas"

export type EsParaClave =
    | "predicacion_grupal"
    | "reunion_entre_semana"
    | "reunion_fin_de_semana"
    | "predicacion_congregacional"
    | "predicacion_carritos"
    | "mapa_territorio"
    | "eventos"
    | "asignaciones"
    | "registro_territorios"
    | "tabla_principal"

export type RecursoCongregacion = {
    congregacion: string
    esPara: EsParaClave | string
    valor: string
    esMapa: boolean
    sheetUrl: string | null
    mapEmbedUrl: string | null
}

export type RecursosPorCongregacion = Partial<Record<EsParaClave, RecursoCongregacion>>

export type UsuarioSession = {
    nombre: string
    nombramiento: string
    participa_en: string
    estado: string
    rol: string
    contrasena?: string
}

const quitarEspacios = (valor?: string) =>
    (valor || "").replace(/\s+/g, " ").trim()

/**
 * Limpia espacios de las claves y valores conservando los acentos tal cual vienen.
 */
function limpiarFila(fila: Record<string, unknown>): Record<string, string> {
    const limpia: Record<string, string> = {}

    for (const [key, value] of Object.entries(fila)) {
        const keyLimpia = quitarEspacios(key).replace(/\s+/g, "_").toLowerCase()
        limpia[keyLimpia] = quitarEspacios(String(value ?? ""))
    }

    return limpia
}

function extraerIdOLink(fila: Record<string, string>): string {
    return (
        fila.dato ||
        fila.id ||
        fila.sheetid ||
        fila.sheet_id ||
        fila.mapid ||
        fila.map_id ||
        fila.link ||
        fila.url ||
        ""
    ).trim()
}

export function urlTablaDesdeId(
    id: string | undefined,
    nombreTabla: string
): string | null {
    const limpio = quitarEspacios(id)
    if (!limpio) return null
    if (limpio.startsWith("http://") || limpio.startsWith("https://")) return limpio
    if (limpio.includes("/")) return `https://opensheet.elk.sh/${limpio}`
    return `https://opensheet.elk.sh/${limpio}/${nombreTabla}`
}

/**
 * Trae la lista única de congregaciones desde Links_Hojas
 */
export async function obtenerCongregacionesDisponibles(): Promise<string[]> {
    const res = await fetch(LINKS_HOJAS_URL)
    if (!res.ok) throw new Error("No se pudo cargar Links_Hojas.")

    const data: Record<string, unknown>[] = await res.json()
    const mapa = new Map<string, string>()

    for (const filaCruda of data) {
        const fila = limpiarFila(filaCruda)
        const cong = fila.congregacion || fila["congregación"] || ""
        if (!cong) continue

        if (!mapa.has(cong)) {
            mapa.set(cong, cong)
        }
    }

    return Array.from(mapa.values())
}

export async function obtenerRecursosCongregacion(
    congregacionUsuario: string
): Promise<RecursosPorCongregacion> {
    const res = await fetch(LINKS_HOJAS_URL)
    if (!res.ok) throw new Error("No se pudo cargar Links_Hojas.")

    const data: Record<string, unknown>[] = await res.json()
    const targetCong = quitarEspacios(congregacionUsuario)
    const mapaRecursos: RecursosPorCongregacion = {}

    for (const filaCruda of data) {
        const fila = limpiarFila(filaCruda)
        const cong = fila.congregacion || fila["congregación"] || ""
        if (cong !== targetCong) continue

        const esPara = quitarEspacios(
            fila.es_para || fila.espara || ""
        ).toLowerCase() as EsParaClave

        const valor = extraerIdOLink(fila)
        if (!esPara || !valor) continue

        const esMapa = esPara === "mapa_territorio"
        const esUrlCompleta = valor.startsWith("http://") || valor.startsWith("https://")

        mapaRecursos[esPara] = {
            congregacion: cong,
            esPara,
            valor,
            esMapa,
            sheetUrl: esMapa
                ? null
                : esUrlCompleta
                    ? valor
                    : `https://opensheet.elk.sh/${valor}`,
            mapEmbedUrl: esMapa
                ? esUrlCompleta
                    ? valor
                    : `https://www.google.com/maps/d/embed?mid=${valor}`
                : null,
        }
    }

    return mapaRecursos
}

/**
 * Trae todos los usuarios de User_Session usando el tabla_principal de la congregación
 */
export async function obtenerUsuariosSession(
    congregacionUsuario: string
): Promise<UsuarioSession[]> {
    const recursos = await obtenerRecursosCongregacion(congregacionUsuario)
    const idPrincipal = recursos.tabla_principal?.valor
    const url = urlTablaDesdeId(idPrincipal, "User_Session")

    if (!url) {
        throw new Error(`No se encontraron datos para ${congregacionUsuario}.`)
    }

    const res = await fetch(url)
    if (!res.ok) throw new Error("No se pudo cargar User_Session.")

    const data: Record<string, unknown>[] = await res.json()
    console.log(data)

    return data
        .map((filaCruda) => {
            const fila = limpiarFila(filaCruda)

            return {
                nombre: quitarEspacios(fila.nombre),
                nombramiento: quitarEspacios(fila.nombramiento),
                participa_en: quitarEspacios(
                    fila.participa_en || fila.participaen || ""
                ),
                estado: quitarEspacios(fila.estado),
                rol: quitarEspacios(fila.rol),
                contrasena:
                    quitarEspacios(
                        fila["contraseña"] || fila.contrasena || fila.password || ""
                    ) || undefined,
            }
        })
        .filter((u) => Boolean(u.nombre))
}

/**
 * Helper para llenar <select> de conductores de predicación sin hardcodear
 */
export function filtrarConductoresPredicacion(usuarios: UsuarioSession[]): string[] {
    return Array.from(
        new Set(
            usuarios
                .filter(
                    (u) =>
                        u.estado === Datos_User_Session.aprobado &&
                        (u.participa_en === Datos_User_Session.todo ||
                            u.participa_en === Datos_User_Session.salida)
                )
                .map((u) => u.nombre)
        )
    )
}

/**
 * Helper para llenar <select> de participantes de reunión sin hardcodear
 */
export function filtrarParticipantesReunion(usuarios: UsuarioSession[]): string[] {
    return Array.from(
        new Set(
            usuarios
                .filter(
                    (u) =>
                        u.estado === Datos_User_Session.aprobado &&
                        (u.participa_en === Datos_User_Session.todo ||
                            u.participa_en === Datos_User_Session.reunion)
                )
                .map((u) => u.nombre)
        )
    )
}