import { NextResponse } from "next/server"

const GOOGLE_SHEETS_WEBHOOK_URL =
    "https://script.google.com/macros/s/AKfycbw3sYT7qEKr1NL-pMQihW8FVcx0WpSaBTuEyfjoeJ3f9u8HcctSbMapvRMn5CIvYyBO/exec"


export async function POST(req: Request) {
    let body: Record<string, unknown>
    try {
        body = await req.json()
    } catch {
        return NextResponse.json(
            { error: "El cuerpo de la petición no es un JSON válido." },
            { status: 400 }
        )
    }

    try {
        const {
            spreadsheetId,
            numero_territorio,
            manzanas_terminadas,
            territorio_completado,
            por_terminar,
            fecha,
            conductor,
        } = body as {
            spreadsheetId?: string
            numero_territorio?: string
            manzanas_terminadas?: string
            territorio_completado?: string
            por_terminar?: string | null
            fecha?: string
            conductor?: string
        }

        const esNoCompletado = territorio_completado?.trim() === "No completado"

        if (
            !spreadsheetId?.trim() ||
            !numero_territorio?.trim() ||
            !manzanas_terminadas?.trim() ||
            !territorio_completado?.trim() ||
            (esNoCompletado && !por_terminar?.trim()) ||
            !fecha?.trim() ||
            !conductor?.trim()
        ) {
            return NextResponse.json({ error: "Faltan datos obligatorios." }, { status: 400 })
        }

        if (!GOOGLE_SHEETS_WEBHOOK_URL.trim()) {
            return NextResponse.json(
                { error: "Falta configurar GOOGLE_SHEETS_WEBHOOK_URL" },
                { status: 500 }
            )
        }

        const res = await fetch(GOOGLE_SHEETS_WEBHOOK_URL.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                spreadsheetId: spreadsheetId.trim(),
                sheetName: "Territorios",
                row: {
                    numero_territorio: numero_territorio.trim(),
                    manzanas_terminadas: manzanas_terminadas.trim(),
                    territorio_completado: territorio_completado.trim(),
                    por_terminar: esNoCompletado ? por_terminar!.trim() : "",
                    fecha: fecha.trim(),
                    conductor: conductor.trim(),
                },
            }),
        })

        const textoRespuesta = await res.text().catch(() => "")
        let gsData: { ok?: boolean; error?: string } = {}

        try {
            gsData = JSON.parse(textoRespuesta)
        } catch {
            return NextResponse.json(
                { error: "Google Apps Script no devolvió JSON válido.", detalle: textoRespuesta },
                { status: 502 }
            )
        }

        if (!res.ok || !gsData.ok) {
            return NextResponse.json(
                {
                    error: gsData.error || `Error al guardar en Territorios (${res.status})`,
                },
                { status: 502 }
            )
        }

        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("Error en POST /api/territorios:", error)
        return NextResponse.json(
            {
                error: "Error interno del servidor",
                detalle: error instanceof Error ? error.message : String(error),
            },
            { status: 500 }
        )
    }
}
