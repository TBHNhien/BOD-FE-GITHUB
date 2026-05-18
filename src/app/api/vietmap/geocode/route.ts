import { corsPreflightResponse, getCorsHeaders } from "@/lib/cors";
import { NextRequest, NextResponse } from "next/server";

export async function OPTIONS(req: NextRequest) {
  return corsPreflightResponse(req);
}

export async function GET(req: NextRequest) {
    const corsHeaders = getCorsHeaders(req);
    const q = req.nextUrl.searchParams.get("q")?.trim();
    const focus = req.nextUrl.searchParams.get("focus");
    const cityId = req.nextUrl.searchParams.get("cityId");
    const wardId = req.nextUrl.searchParams.get("wardId");
    const adminNew = req.nextUrl.searchParams.get("admin_new");

    if (!q || q.length < 2) {
        return NextResponse.json(
            {
                data: [],
                message: "Keyword must be at least 2 characters",
            },
            { status: 400, headers: corsHeaders },
        )
    }

    const apiKey = process.env.VIETMAP_API_KEY;

    if(!apiKey){
        return NextResponse.json(
            {message: "Apikey Error"},
           { status: 500, headers: corsHeaders },
        )
    }

    const params = new URLSearchParams({
        apiKey,
        text: q,
        display_type: "5"
    })

    if(focus)
        params.set("focus", focus)
    if(cityId)
        params.set("cityId", cityId)
    if(wardId)
        params.set("wardId", wardId)
    if(adminNew)
        params.set("admin_new", adminNew)

    const vietmapUrl = `https://maps.vietmap.vn/api/search/v4?${params.toString()}`;

    try{
        const res = await fetch(vietmapUrl, {
            method: "GET",
            cache: "no-store"
        })

        const rawText = await res.text();
        if(!res.ok){
            return NextResponse.json(
                {
                    message: "Vietmap search failed",
                    upstreamStatus: res.status,
                    upstreamBody: rawText,
                },
                { status: res.status, headers: corsHeaders },
            );
        }
        return NextResponse.json(JSON.parse(rawText), {
            headers: corsHeaders,
        });
    }catch {
        return NextResponse.json(
            { message: "Internal server error when calling Vietmap search" },
            { status: 500, headers: corsHeaders }
        );
    }
}