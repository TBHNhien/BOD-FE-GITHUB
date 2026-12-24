/** Nối thêm các mục danh mục chưa có trong dữ liệu BE (xếp theo tên) để biểu đồ hiện đủ quy mô. */
export const appendMissingEntries = <Row>(
  rows: readonly Row[],
  getId: (row: Row) => number | null,
  catalog: readonly { id: number; name: string }[],
  toEmptyRow: (entry: { id: number; name: string }) => Row,
): Row[] => {
  const present = new Set(rows.map(getId));
  return [
    ...rows,
    ...catalog
      .filter((entry) => !present.has(entry.id))
      .sort((a, b) => a.name.localeCompare(b.name, "vi"))
      .map(toEmptyRow),
  ];
};
