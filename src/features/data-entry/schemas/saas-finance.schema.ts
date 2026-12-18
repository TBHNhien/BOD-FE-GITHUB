import { z } from "zod";

export const SAAS_BILLING_CYCLES = ["MONTHLY", "QUARTERLY", "YEARLY", "ONE_TIME"] as const;
export type SaasBillingCycle = (typeof SAAS_BILLING_CYCLES)[number];

export const makeSaasFinanceSchema = (
  validSubscriptionIds: ReadonlySet<string>,
  messages: { required: string; money: string; positive: string; date: string; dateOrder: string },
) =>
  z.discriminatedUnion("mode", [
    z
      .object({
        mode: z.literal("schedule"),
        subscriptionId: z.string().refine((id) => validSubscriptionIds.has(id), messages.required),
        contractId: z.string().regex(/^[1-9]\d*$/, messages.required),
        title: z.string().trim().min(1, messages.required),
        dueDate: z.iso.date(messages.date),
        amount: z
          .string()
          .regex(/^\d{1,15}$/, messages.money)
          .refine((value) => Number(value) > 0, messages.positive),
        serviceFrom: z.union([z.literal(""), z.iso.date(messages.date)]).optional(),
        serviceTo: z.union([z.literal(""), z.iso.date(messages.date)]).optional(),
        notes: z.string().trim().optional(),
      })
      .refine(
        (values) =>
          !values.serviceFrom || !values.serviceTo || values.serviceTo >= values.serviceFrom,
        {
          path: ["serviceTo"],
          message: messages.dateOrder,
        },
      ),
    z.object({
      mode: z.literal("contract"),
      subscriptionId: z.string().refine((id) => validSubscriptionIds.has(id), messages.required),
      contractValue: z.string().regex(/^\d{1,15}$/, messages.money),
      signedAt: z.iso.date(messages.date),
      billingCycle: z.enum(SAAS_BILLING_CYCLES, messages.required),
    }),
    z.object({
      mode: z.literal("receipt"),
      subscriptionId: z.string().refine((id) => validSubscriptionIds.has(id), messages.required),
      contractId: z.string().regex(/^[1-9]\d*$/, messages.required),
      scheduleId: z.string().regex(/^[1-9]\d*$/, messages.required),
      amount: z
        .string()
        .regex(/^\d{1,15}$/, messages.money)
        .refine((value) => Number(value) > 0, messages.positive),
      receivedDate: z.iso.date(messages.date),
    }),
  ]);

export type SaasFinanceValues = z.infer<ReturnType<typeof makeSaasFinanceSchema>>;
