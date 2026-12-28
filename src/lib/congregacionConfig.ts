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


export const normalizarTexto = (valor?: string) =>
    (valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()

const normalizarClave = (valor?: string) =>
    normalizarTexto(valor)
        .replace(/\s+/g, "_")
        .replace(/-+/g, "_")

function extraerIdOLink(fila: Record<string, unknown>): string {
    return String(
        fila.dato ??
        fila.Dato ??
        fila.id ??
        fila.ID ??
        fila.sheetId ??
        fila.Sheet_Id ??
        fila.mapId ??
        fila.Map_Id ??
        fila.link ??
        fila.Link ??
        fila.url ??
        fila.URL ??
        ""
    ).trim()
}

export function urlTablaDesdeId(
    id: string | undefined,
    nombreTabla: string
): string | null {
    const limpio = (id || "").trim()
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

    for (const fila of data) {
        const cong = String(
            fila.congregacion ?? fila.Congregacion ?? fila.Congregación ?? ""
        ).trim()
        if (!cong) continue

        const key = normalizarTexto(cong)
        if (!mapa.has(key)) {
            mapa.set(key, cong)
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
    const targetCong = normalizarTexto(congregacionUsuario)
    const mapaRecursos: RecursosPorCongregacion = {}

    for (const fila of data) {
        const cong = String(
            fila.congregacion ?? fila.Congregacion ?? fila.Congregación ?? ""
        )
        if (normalizarTexto(cong) !== targetCong) continue

        const esPara = normalizarClave(
            String(fila.es_para ?? fila.esPara ?? fila.Es_Para ?? "")
        ) as EsParaClave

        const valor = extraerIdOLink(fila)
        if (!esPara || !valor) continue

        const esMapa = esPara === "mapa_territorio"
        const esUrlCompleta = valor.startsWith("http://") || valor.startsWith("https://")

        mapaRecursos[esPara] = {
            congregacion: cong.trim(),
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
        throw new Error(`No se encontró tabla_principal para ${congregacionUsuario}.`)
    }

    const res = await fetch(url)
    if (!res.ok) throw new Error("No se pudo cargar User_Session.")

    const data: Record<string, unknown>[] = await res.json()

    return data
        .map((fila) => ({
            nombre: String(fila.nombre ?? fila.Nombre ?? "").trim(),
            nombramiento: String(fila.nombramiento ?? fila.Nombramiento ?? "").trim(),
            participa_en: normalizarClave(
                String(fila.participa_en ?? fila.participaEn ?? "")
            ),
            estado: normalizarClave(String(fila.estado ?? fila.Estado ?? "")),
            rol: normalizarClave(String(fila.rol ?? fila.Rol ?? "")),
            contrasena: String(
                fila["contraseña"] ?? fila.contrasena ?? fila.password ?? ""
            ).trim() || undefined,
        }))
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