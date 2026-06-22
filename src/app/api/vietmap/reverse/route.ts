import { corsPreflightResponse, getCorsHeaders } from "@/lib/cors";
import { NextRequest, NextResponse } from "next/server";

const HCM_CODE = "12";

export async function OPTIONS(req: NextRequest) {
  return corsPreflightResponse(req);
}

export async function GET(req: NextRequest) {
    const corsHeaders = getCorsHeaders(req);
    const lat = req.nextUrl.searchParams.get("lat");
    const lng = req.nextUrl.searchParams.get("lng");

    if(!lat || !lng){
        return NextResponse.json(
            { message: "Missing lat/lng" },
            { status: 400, headers: corsHeaders }
        )
    }
    const apiKey = process.env.VIETMAP_API_KEY;

    if(!apiKey){
        return NextResponse.json(
            { message: "Missing key Vietmap" },
            { status: 500, headers: corsHeaders }
        )
    }
    const params = new URLSearchParams({
        apikey: apiKey,
        lat,
        lng,
        display_type: "5",
    });

    try{
        const res = await fetch(
            `https://maps.vietmap.vn/api/reverse/v4?${params.toString()}`,
            { method: "GET", cache: "no-store" }
        );
        const json = await res.json();

        if(!res.ok){
            return NextResponse.json(
                {
                    message: "Vietmap reverse failed",
                    upstreamStatus: res.status,
                    upstreamBody: json,
                },
                { status: res.status, headers: corsHeaders }
            )
        }

        const item = Array.isArray(json) ? json[0] : json;
        const src = item?.data_new || item;

        const cityBoundary = src?.boundaries.find((boundary: any) => String(boundary.type) === "0");

        const isInHCM = String(cityBoundary?.id) === HCM_CODE || cityBoundary?.name?.toLowerCase()?.includes("hồ chí minh") || cityBoundary?.full_name?.toLowerCase()?.includes("hồ chí minh");

        if(!isInHCM){
            return NextResponse.json(
                {
                    message: "Selected location is outside Hồ Chí Minh",
                    isValid: false,
                    data: src,
                },
                { status: 422, headers: corsHeaders }
            )
        }

        return NextResponse.json({
            isValid: true,
            data: {
                lat: src?.lat ?? Number(lat),
                lng: src?.lng ?? Number(lng),
                fullAddress: src?.display || src?.address || "",
                address: src?.address || "",
                name: src?.name || "",
                boundaries: src?.boundaries || [],
            },
            
        },
        {headers: corsHeaders}
    )
    }catch{
        return NextResponse.json(
            { message: "Internal server error when calling Vietmap reverse" },
            { status: 500, headers: corsHeaders }
        )
    }
}