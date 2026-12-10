import { NextResponse } from "next/server"

const GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbw3sYT7qEKr1NL-pMQihW8FVcx0WpSaBTuEyfjoeJ3f9u8HcctSbMapvRMn5CIvYyBO/exec"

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
            cuando_empezo,
            cuando_termino,
            conductor,
        } = body as {
            spreadsheetId?: string
            numero_territorio?: string
            manzanas_terminadas?: string
            cuando_empezo?: string
            cuando_termino?: string
            conductor?: string
        }

        if (
            !numero_territorio?.trim() ||
            !manzanas_terminadas?.trim() ||
            !cuando_empezo?.trim() ||
            !conductor?.trim()
        ) {
            return NextResponse.json({ error: "Faltan datos" }, { status: 400 })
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
                spreadsheetId,
                sheetName: "Territorios",
                row: {
                    numero_territorio: numero_territorio.trim(),
                    manzanas_terminadas: manzanas_terminadas.trim(),
                    cuando_empezo: cuando_empezo.trim(),
                    cuando_termino: cuando_termino?.trim() || "",
                    conductor: conductor.trim(),
                },
            }),
        })

        if (!res.ok) {
            const detalle = await res.text().catch(() => "")
            return NextResponse.json(
                { error: `Error al guardar en Territorios (${res.status})`, detalle },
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