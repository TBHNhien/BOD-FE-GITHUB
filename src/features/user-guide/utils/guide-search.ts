import { removeVietnameseTones } from "@/shared/utils/text-search";
import type { GuideBlock, GuideScreen, GuideTab } from "../types/user-guide.type";

export interface GuideBlockHit {
  tab: GuideTab;
  screen: GuideScreen;
  block: GuideBlock;
}

export interface GuideUnusedHit {
  tab: GuideTab;
  row: string[];
}

const normalize = (text: string) => removeVietnameseTones(text).toLowerCase();

const blockText = (block: GuideBlock): string =>
  [
    block.title,
    block.formula ?? "",
    ...block.input,
    ...block.calc,
    ...(block.notes ?? []),
    ...(block.example?.inputs.flat() ?? []),
    ...(block.example?.outputs.map(([label, value]) => `${label} ${value}`) ?? []),
    block.example?.result ?? "",
  ].join(" ");

/** Tìm không phân biệt dấu / hoa thường; mọi từ trong câu tìm đều phải có mặt ("doanh thu thang"). */
export const searchGuide = (
  tabs: readonly GuideTab[],
  query: string,
  errorRows: readonly string[][] = [],
): { blocks: GuideBlockHit[]; unused: GuideUnusedHit[]; errors: string[][] } => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return { blocks: [], unused: [], errors: [] };
  const matches = (text: string) => {
    const haystack = normalize(text);
    return words.every((word) => haystack.includes(word));
  };

  const blocks = tabs.flatMap((tab) =>
    tab.screens.flatMap((screen) =>
      screen.blocks
        .filter((block) => matches(`${screen.title} ${blockText(block)}`))
        .map((block) => ({ tab, screen, block })),
    ),
  );
  const unused = tabs.flatMap((tab) =>
    (tab.unused ?? []).filter((row) => matches(row.join(" "))).map((row) => ({ tab, row })),
  );
  const errors = errorRows.filter((row) => matches(row.join(" ")));
  return { blocks, unused, errors };
};
