import { NextResponse } from "next/server";
import { buildAopDocumentPdf } from "@/app/api/_mock-db/aop-documents";
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!/^mebisoft-(plan|quotation)-2027$/.test(id))
    return NextResponse.json(
      { result: false, data: null, message: "Không tìm thấy hồ sơ.", statusCode: 404 },
      { status: 404 },
    );
  return new Response(buildAopDocumentPdf(id), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="aop-2027.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}
