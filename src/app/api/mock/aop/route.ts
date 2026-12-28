import { NextResponse } from "next/server";
import { getAopDocuments } from "@/app/api/_mock-db/aop-documents";
import type { AopCatalog, AopPlan } from "@/features/aop";
// shortcut: replace this Mebisoft-only fixture when BE AOP APIs are available.
export function GET() {
  const prices: AopCatalog["prices"] = [
    {
      id: "implementation",
      name: "Triển khai phần mềm",
      unit: "dự án",
      unitPrice: 450_000_000,
      company: "mebisoft",
    },
    {
      id: "saas-monthly",
      name: "Gói SaaS theo tháng",
      unit: "gói/tháng",
      unitPrice: 5_000_000,
      company: "mebisoft",
    },
    {
      id: "consulting",
      name: "Tư vấn chuyển đổi số",
      unit: "gói",
      unitPrice: 150_000_000,
      company: "mebisoft",
    },
  ];
  const months: AopPlan["months"] = Array.from({ length: 12 }, (_, index) => {
    const entered = index < 10;
    const expenses: Record<string, string> = {};
    for (const [key, value] of Object.entries({
      salary: 920,
      operations: 290,
      infrastructure: 75,
      commission: 35,
      other: 15,
    }))
      expenses[key] = entered ? String((value + index * 5) * 1_000_000) : "";
    const revenues = [];
    if (entered)
      revenues.push(
        {
          id: `project-${index}`,
          priceId: "implementation",
          quantity: 2 + (index % 3),
          unitPrice: "450000000",
        },
        {
          id: `saas-${index}`,
          priceId: "saas-monthly",
          quantity: 60 + index * 4,
          unitPrice: "5000000",
        },
      );
    return { month: index + 1, expenses, revenues, note: "" };
  });
  const data: AopCatalog = {
    prices,
    documents: getAopDocuments("mebisoft"),
    plan: { year: 2027, company: "mebisoft", months, updatedAt: null },
  };
  return NextResponse.json({ result: true, data, message: "OK", statusCode: 200 });
}
