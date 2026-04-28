import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const refid = req.nextUrl.searchParams.get("refid");

    if (!refid) {
        return NextResponse.json({ message: "Missing refid" }, { status: 400 });
    }

    const apikey = process.env.VIETMAP_API_KEY || process.env.NEXT_PUBLIC_VIETMAP_API_KEY;

    if (!apikey) {
        return NextResponse.json(
        { message: "Missing VIETMAP_API_KEY" },
        { status: 500 }
        );
    }

    const params = new URLSearchParams({apikey, refid});

    const res = await fetch(
        `https://maps.vietmap.vn/api/place/v4?${params.toString()}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        const text = await res.text();
        return NextResponse.json(
            { message: "Vietmap place failed", detail: text },
            { status: res.status }
        );
    }
    const json = await res.json();
    return NextResponse.json(json);
}