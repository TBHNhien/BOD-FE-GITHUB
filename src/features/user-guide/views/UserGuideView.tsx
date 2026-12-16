"use client";

import {
  BookOpen,
  Building2,
  EyeOff,
  FileText,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  MonitorCheck,
  TriangleAlert,
  type LucideIcon,
  ListOrdered,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import {
  AppButton,
  AppSearchInput,
  SectionCard,
  SettingsSectionPage,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { GuideBlockCard, GuidePath } from "../components/GuideBlockCard";
import type { GuideSimpleSection, GuideTab } from "../types/user-guide.type";
import { searchGuide } from "../utils/guide-search";

// Icon theo phân hệ, khớp icon trên sidebar.
const TAB_ICONS: Record<string, LucideIcon> = {
  m1: Landmark,
  m2: FolderKanban,
  m3: Layers,
  m4: Building2,
  m5: FileText,
  m6: Handshake,
};

const GuideTable = ({ columns, rows }: { columns: string[]; rows: string[][] }) => (
  <div className="border-border overflow-x-auto rounded-xl border">
    <table className="w-full min-w-xl text-left text-sm">
      <thead className="bg-muted/40 text-muted-foreground text-xs">
        <tr>
          {columns.map((col) => (
            <th key={col} className="px-3 py-2 font-medium">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("|")} className="border-border border-t align-top">
            {row.map((cell, i) => (
              <td
                key={`${i}-${cell}`}
                className={
                  i === 0 ? "text-foreground px-3 py-2 font-medium" : "text-foreground px-3 py-2"
                }
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/**
 * Cấu Hình Hệ Thống → Hướng dẫn sử dụng: 6 tab theo 6 phân hệ BOD xem. Mỗi khối kể theo 3 bước
 * "Bạn nhập → Hệ thống tính → Màn hình hiện"; cuối tab liệt kê ô có nhập nhưng chưa hiển thị.
 * Nội dung nằm ở `src/messages/user-guide/*.json` để giữ vi/en đồng bộ.
 */
export const UserGuideView = () => {
  const t = useTranslations("userGuide");
  const tabs = t.raw("tabs") as GuideTab[];
  const principles = t.raw("principles") as GuideSimpleSection;
  const errors = t.raw("errors") as GuideSimpleSection;

  const [tabParam, setTabParam] = useQueryState(
    "tab",
    parseAsString
      .withDefault(tabs[0].key)
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const activeTab = tabs.some((tab) => tab.key === tabParam) ? tabParam : tabs[0].key;

  const [query, setQuery] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ history: "replace", clearOnDefault: true }),
  );
  const isSearching = query.trim() !== "";
  const hits = searchGuide(tabs, query, errors.table?.rows);
  const hitCount = hits.blocks.length + hits.unused.length + hits.errors.length;
  const openTab = (tabKey: string) => {
    void setQuery("");
    void setTabParam(tabKey);
  };

  return (
    <SettingsSectionPage>
      <div className="space-y-5">
        <SectionCard titleIcon={BookOpen} title={principles.title}>
          <ul className="text-foreground list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
            {(principles.items ?? []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </SectionCard>

        {/* Dính ngay dưới topbar (56px mobile / 64px desktop) để cuộn tới đâu cũng tìm được; trang này không có Page Action Bar. */}
        <div className="bg-background/95 sticky-fade sticky top-14 z-10 -mx-4 px-4 py-2 backdrop-blur-md [--sticky-fade-color:var(--background)] lg:top-16">
          <AppSearchInput
            value={query}
            onDebouncedValueChange={(next) => void setQuery(next)}
            placeholder={t("labels.searchPlaceholder")}
            className="w-full sm:max-w-xl"
          />
        </div>

        {isSearching && (
          <div className="space-y-4" aria-live="polite">
            <p className="text-foreground text-sm font-semibold">
              {hitCount > 0
                ? t("labels.searchResults", { count: hitCount, query: query.trim() })
                : t("labels.searchEmpty", { query: query.trim() })}
            </p>

            {hits.blocks.map(({ tab, screen, block }) => (
              <section key={`${tab.key}-${screen.key}-${block.key}`} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <GuidePath path={`${tab.label} → ${screen.title}`} />
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openTab(tab.key)}
                  >
                    {t("labels.searchOpenTab")}
                  </AppButton>
                </div>
                <GuideBlockCard block={block} />
              </section>
            ))}

            {hits.unused.length > 0 && (
              <SectionCard titleIcon={EyeOff} titlePill="warning" title={t("labels.unusedTitle")}>
                <GuideTable
                  columns={[
                    t("labels.searchUnusedTab"),
                    t("labels.unusedField"),
                    t("labels.unusedWhere"),
                    t("labels.unusedNote"),
                  ]}
                  rows={hits.unused.map(({ tab, row }) => [tab.label, ...row])}
                />
              </SectionCard>
            )}

            {hits.errors.length > 0 && errors.table && (
              <SectionCard titleIcon={TriangleAlert} title={errors.title}>
                <GuideTable columns={errors.table.columns} rows={hits.errors} />
              </SectionCard>
            )}
          </div>
        )}

        <Tabs
          value={activeTab}
          onValueChange={(value) => void setTabParam(value)}
          className={isSearching ? "hidden" : "space-y-5"}
        >
          <TabsList>
            {tabs.map((tab) => {
              const Icon = TAB_ICONS[tab.key] ?? BookOpen;
              return (
                <TabsTrigger key={tab.key} value={tab.key}>
                  <Icon aria-hidden />
                  <span>{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.key} value={tab.key}>
              {activeTab === tab.key && (
                <div className="space-y-7">
                  {Boolean(tab.intro) && (
                    <p className="text-foreground text-sm leading-relaxed">{tab.intro}</p>
                  )}

                  {tab.screens.map((screen) => (
                    <section key={screen.key} aria-label={screen.title} className="space-y-4">
                      <div className="space-y-2">
                        <h2 className="text-foreground flex items-center gap-2 text-base font-bold">
                          <MonitorCheck aria-hidden className="text-primary size-4 shrink-0" />
                          {screen.title}
                        </h2>
                        <p className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
                          {t("labels.viewAt")}
                          <GuidePath path={screen.path} />
                        </p>
                        {Boolean(screen.intro) && (
                          <p className="text-foreground text-sm leading-relaxed">{screen.intro}</p>
                        )}
                      </div>
                      {screen.steps && screen.steps.length > 0 && (
                        <SectionCard titleIcon={ListOrdered} title={t("labels.steps")}>
                          <ol className="text-foreground list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
                            {screen.steps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </SectionCard>
                      )}
                      {screen.blocks.map((block) => (
                        <GuideBlockCard key={block.key} block={block} />
                      ))}
                    </section>
                  ))}

                  {tab.unused && tab.unused.length > 0 && (
                    <SectionCard
                      titleIcon={EyeOff}
                      titlePill="warning"
                      title={t("labels.unusedTitle")}
                    >
                      <div className="space-y-3">
                        <p className="text-foreground text-sm leading-relaxed">
                          {t("labels.unusedIntro")}
                        </p>
                        <GuideTable
                          columns={[
                            t("labels.unusedField"),
                            t("labels.unusedWhere"),
                            t("labels.unusedNote"),
                          ]}
                          rows={tab.unused}
                        />
                      </div>
                    </SectionCard>
                  )}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {!isSearching && (
          <SectionCard titleIcon={TriangleAlert} title={errors.title}>
            {errors.table && <GuideTable columns={errors.table.columns} rows={errors.table.rows} />}
          </SectionCard>
        )}
      </div>
    </SettingsSectionPage>
  );
};
