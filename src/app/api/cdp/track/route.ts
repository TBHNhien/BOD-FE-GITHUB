import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

const BASE_URL = process.env.CDP_BASE_URL
const API_KEY = process.env.CDP_API_KEY
const CLIENT_ID = process.env.CDP_CLIENT_ID

export async function POST(req: NextRequest){
    try {
        if (!BASE_URL || !API_KEY || !CLIENT_ID) {
            return NextResponse.json(
                { message: 'Missing CDP env' },
                { status: 500 }
            )
        }
        const body = await req.json()

        const response = await axios.post(`${BASE_URL}/api/events`, body, {
            headers: {
                'Content-Type': 'application/json',
                'X-Api-Key': API_KEY,
                'X-Client-Id': CLIENT_ID,
            },
        })
        return NextResponse.json(response.data, { status: response.status })
    } catch (error) {
        const status = error?.response?.status ?? 500;
        const data = error?.response?.data ?? { message: 'Internal server error' }
        console.error('CDP error: ', data)
        return NextResponse.json(data, { status })
    }
}