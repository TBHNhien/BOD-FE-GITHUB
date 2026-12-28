import type { AopDocument } from "@/features/aop";

const documentLines = (id: string) => {
  const company = "Mebisoft";
  if (id.includes("quotation"))
    return [
      `${company} - Infrastructure quotation 2027`,
      "Service: Cloud infrastructure and hosting",
      "Billing: Monthly",
      "Currency: VND",
      "Related plan: AOP 2027",
    ];
  return [
    `${company} - Annual Operating Plan 2027`,
    "Planning period: January - December 2027",
    "Expected revenue: products and services",
    "Expense categories: personnel, operations, infrastructure, commission",
    "Amounts are maintained in the AOP planning screen.",
  ];
};

export const buildAopDocumentPdf = (id: string) => {
  const lines = documentLines(id);
  const text = lines
    .map((line, index) => `${index === 0 ? "" : "0 -28 Td "}(${line}) Tj`)
    .join("\n");
  const stream = `BT /F1 12 Tf 50 780 Td ${text} ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const [index, object] of objects.entries()) {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  }
  const start = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets
    .slice(1)
    .map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`)
    .join("")}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
  return pdf;
};

export const getAopDocuments = (company: "mebisoft"): AopDocument[] => [
  {
    id: `${company}-plan-2027`,
    group: "plan",
    fileName: "Ke-hoach-ngan-sach-2027.pdf",
    contentType: "application/pdf",
    size: Buffer.byteLength(buildAopDocumentPdf(`${company}-plan-2027`)),
    addedAt: "2026-12-27T08:00:00.000Z",
  },
  {
    id: `${company}-quotation-2027`,
    group: "quotation",
    fileName: "Bao-gia-ha-tang-va-van-hanh-2027.pdf",
    contentType: "application/pdf",
    size: Buffer.byteLength(buildAopDocumentPdf(`${company}-quotation-2027`)),
    addedAt: "2026-12-27T09:30:00.000Z",
  },
];
