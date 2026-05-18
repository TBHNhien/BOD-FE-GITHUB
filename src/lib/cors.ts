import { NextRequest, NextResponse } from "next/server";

const allowedOrigins = [
    "http://localhost:5173",
    "https://cms.mebifarm.vn",
    "https://dev-cms-farm.mebisoft.vn",
];

export function getCorsHeaders(req: NextRequest){
    const origin = req.headers.get("origin") || "";
    const allowedOrigin = allowedOrigins.includes(origin) ? origin : "";

    return {
        "Access-Control-Allow-Origin": allowedOrigin,
        "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };
}

export function corsPreflightResponse(req: NextRequest) {
    return new NextResponse(null, {
        status: 204,
        headers: getCorsHeaders(req),
    });
}