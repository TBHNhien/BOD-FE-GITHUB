import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const q = req.nextUrl.searchParams.get("q")?.trim();
    const focus = req.nextUrl.searchParams.get("focus");

    if (!q) {
        return NextResponse.json({ data: [] });
    }

    const apikey = process.env.VIETMAP_API_KEY;

    if (!apikey) {
        return NextResponse.json(
            { message: "Missing VIETMAP_API_KEY" },
            { status: 500 }
        );
    }

    const params = new URLSearchParams({
        apikey,
        text: q,
        display_type: "6",
    });

    if (focus) {
        params.set("focus", focus);
    }

    const vietmapUrl = `https://maps.vietmap.vn/api/autocomplete/v4?${params.toString()}`;

    try {
        const res = await fetch(vietmapUrl, {
            method: "GET",
            cache: "no-store",
        });

        const rawText = await res.text();

        if (!res.ok) {
            return NextResponse.json(
                {
                    message: "Vietmap autocomplete failed",
                    upstreamStatus: res.status,
                    upstreamBody: rawText,
                },
                { status: res.status }
            );
        }

        return NextResponse.json(JSON.parse(rawText));
    } catch (error) {
        console.error("Autocomplete route error:", error);

        return NextResponse.json(
            {message: "Internal server error when calling Vietmap autocomplete"},
            { status: 500 }
        );
    }
}