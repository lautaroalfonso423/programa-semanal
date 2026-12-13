export const SHEET_BASE_URL =
    "https://opensheet.elk.sh/122SwD53EyAELMR6x-dD86eRVIW4Uva-9W8yOtpred9k"

export const MAP_ID = "12e40jLmRQSPotpgZ-W8V77N3fp_YH6k"

export type SalidaBase = {
    Dia: string
    Hora: string
    Ubicacion: string
    Dato_Adicional: string
    Conductor: string
    Territorio: string
    Terminar_Principal: string
    Coordenadas: string
    Territorio_Secundario: string
    Terminar_Secundario: string
    Link_de_Zoom: string
}

export function formatearFechaActual(): string {
    return new Date().toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}

export function construirUrlMapa(territorioVal: string, linkVal: string): string {
    const rawLink = (linkVal || "").trim()
    const rawTerritorio = (territorioVal || "").trim()
    const linkLimpiado = rawLink.replace(/\s*\(\d+\)$/, "").trim()

    if (linkLimpiado.includes(",") && !isNaN(parseFloat(linkLimpiado.split(",")[0]))) {
        const coords = linkLimpiado.replace(/\s+/g, "")
        return `https://www.google.com/maps/d/embed?mid=${MAP_ID}&ll=${coords}&z=17`
    }

    if (rawTerritorio) {
        return `https://www.google.com/maps/d/embed?mid=${MAP_ID}&q=${encodeURIComponent(rawTerritorio)}`
    }

    return `https://www.google.com/maps/d/embed?mid=${MAP_ID}&ehbc=2E312F`
}
