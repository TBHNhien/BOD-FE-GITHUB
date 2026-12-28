import { z } from "zod";
import { aopPlanSchema } from "../schemas/aop.schema";
import type { AopCompany, AopSavedPlan } from "../types/aop.type";

const savedPlanSchema = z.object({
  plan: aopPlanSchema,
  documents: z.array(
    z.object({
      id: z.string(),
      group: z.enum(["plan", "quotation", "voucher", "other"]),
      fileName: z.string(),
      contentType: z.string(),
      size: z.number().nonnegative(),
      addedAt: z.iso.datetime(),
      file: z.instanceof(Blob).optional(),
    }),
  ),
});
const storageKey = (userId: string, company: AopCompany) => `${userId}:${company}:2027`;
const openDatabase = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("bod-aop", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("plans");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new Error("Không thể mở dữ liệu kế hoạch."));
    request.onblocked = () => reject(new Error("Vui lòng đóng các thẻ AOP khác và thử lại."));
  });

export const readSavedAop = async (
  userId: string,
  company: AopCompany,
): Promise<AopSavedPlan | null> => {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("plans", "readonly");
    const request = transaction.objectStore("plans").get(storageKey(userId, company));
    let result: unknown;
    request.onsuccess = () => {
      result = request.result;
    };
    transaction.oncomplete = () => {
      database.close();
      if (result === undefined) {
        resolve(null);
        return;
      }
      const parsed = savedPlanSchema.safeParse(result);
      if (!parsed.success || parsed.data.plan.company !== company) {
        reject(new Error("Dữ liệu kế hoạch không hợp lệ."));
        return;
      }
      resolve(parsed.data);
    };
    transaction.onerror = () => {
      database.close();
      reject(new Error("Không thể đọc kế hoạch."));
    };
    transaction.onabort = transaction.onerror;
  });
};

export const writeSavedAop = async (userId: string, values: AopSavedPlan) => {
  const data = savedPlanSchema.parse(values);
  const database = await openDatabase();
  return new Promise<void>((resolve, reject) => {
    const transaction = database.transaction("plans", "readwrite");
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(new Error("Không thể lưu kế hoạch và hồ sơ. Vui lòng thử lại."));
    };
    transaction.onabort = transaction.onerror;
    try {
      transaction.objectStore("plans").put(data, storageKey(userId, data.plan.company));
    } catch {
      transaction.abort();
      database.close();
      reject(new Error("Không thể lưu kế hoạch và hồ sơ. Vui lòng thử lại."));
    }
  });
};
