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

export type RecursoCongregacion = {
    congregacion: string
    esPara: EsParaClave | string
    valor: string
    esMapa: boolean
    sheetUrl: string | null
    mapEmbedUrl: string | null
}

export type RecursosPorCongregacion = Partial<Record<EsParaClave, RecursoCongregacion>>

const normalizar = (valor?: string) =>
    (valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "_")
        .replace(/-+/g, "_")
        .trim()
        .toLowerCase()

const normalizarCongregacion = (valor?: string) =>
    (valor || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()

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

export async function obtenerRecursosCongregacion(
    congregacionUsuario: string
): Promise<RecursosPorCongregacion> {
    const res = await fetch(LINKS_HOJAS_URL)
    if (!res.ok) throw new Error("No se pudo cargar Links_Hojas.")

    const data: Record<string, unknown>[] = await res.json()
    const targetCong = normalizarCongregacion(congregacionUsuario)

    const mapaRecursos: RecursosPorCongregacion = {}

    for (const fila of data) {
        const cong = String(
            fila.congregacion ?? fila.Congregacion ?? fila.Congregación ?? ""
        )
        if (normalizarCongregacion(cong) !== targetCong) continue

        const esPara = normalizar(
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
