import { corsPreflightResponse, getCorsHeaders } from "@/lib/cors";
import { NextRequest, NextResponse } from "next/server";

export async function OPTIONS(req: NextRequest) {
  return corsPreflightResponse(req);
}

export async function GET(req: NextRequest) {
    const corsHeaders = getCorsHeaders(req);
    const refid = req.nextUrl.searchParams.get("refid");

    if (!refid) {
        return NextResponse.json({ message: "Missing refid" }, { status: 400, headers: corsHeaders });
    }

    const apikey = process.env.VIETMAP_API_KEY;

    if (!apikey) {
        return NextResponse.json(
            { message: "Missing VIETMAP_API_KEY" },
            { status: 500, headers: corsHeaders}
        );
    }

    const params = new URLSearchParams({
        apikey,
        refid,
    });

    const vietmapUrl = `https://maps.vietmap.vn/api/place/v4?${params.toString()}`;

    try {
        const res = await fetch(vietmapUrl, {
            method: "GET",
            cache: "no-store",
        });

        const rawText = await res.text();

        if (!res.ok) {
            return NextResponse.json(
                {
                    message: "Vietmap place failed",
                    upstreamStatus: res.status,
                    upstreamBody: rawText,
                },
                { status: res.status, headers: corsHeaders }
            );
        }

        return NextResponse.json(JSON.parse(rawText), {
            headers: corsHeaders,
        });
    } catch {
        return NextResponse.json(
            { message: "Internal server error when calling Vietmap place" },
            { status: 500, headers: corsHeaders }
        );
    }
}