"use client";

import { Mail, Phone, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, TruncatedText } from "@/shared/components";
import {
  resolvePartnerStatusLabel,
  resolvePartnerStatusTone,
  resolvePartnerTypeLabel,
} from "../configs/partner.columns";
import type { PartnerListItem } from "../types/partner.type";
import { PartnerUsageSummary } from "./PartnerUsageSummary";

interface PartnerCardListProps {
  items: PartnerListItem[];
  onOpenDetail: (partner: PartnerListItem) => void;
}

export const PartnerCardList = ({ items, onOpenDetail }: PartnerCardListProps) => {
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const tHints = useTranslations("partners.hints");
  const tFields = useTranslations("partners.fields");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {items.map((partner) => (
        <div
          key={partner.id}
          role="button"
          tabIndex={0}
          onClick={() => onOpenDetail(partner)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenDetail(partner);
            }
          }}
          className="border-border bg-card hover:border-primary/35 focus-visible:border-primary cursor-pointer rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-foreground text-base font-bold">{partner.name}</h3>
              <p className="text-muted-foreground text-xs">
                {resolvePartnerTypeLabel(partner.partnerType, tTypes)}
              </p>
            </div>
            <StatusBadge
              tone={resolvePartnerStatusTone(partner.status)}
              className="shrink-0 whitespace-nowrap"
            >
              {resolvePartnerStatusLabel(partner.status, tStatus)}
            </StatusBadge>
          </div>

          <PartnerUsageSummary partner={partner} className="mt-3 max-w-none" />

          <div className="border-border text-muted-foreground mt-3 space-y-1.5 border-t pt-3 text-xs">
            <p className="inline-flex items-center gap-1.5">
              <User className="text-primary size-3.5 shrink-0" />
              <span className="text-foreground font-medium">
                {tFields("representativeName")}:{" "}
                {partner.representativeName ?? tHints("noRepresentative")}
              </span>
            </p>
            {Boolean(partner.email) && (
              <div className="flex items-center gap-1.5">
                <Mail className="size-3.5 shrink-0" />
                <TruncatedText text={partner.email!} lines={1} />
              </div>
            )}
            {Boolean(partner.phone) && (
              <p className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="size-3.5 shrink-0" />
                {partner.phone}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
