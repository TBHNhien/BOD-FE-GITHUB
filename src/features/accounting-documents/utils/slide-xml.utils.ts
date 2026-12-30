// Mức PowerPoint tự giới hạn: file xuất từ công cụ khác hay ghi lớn hơn.
const MAX_CORNER = 50_000;

/** Sửa 2 chỗ thư viện vẽ sai so với PowerPoint: góc bo vượt mức tối đa và ảnh nền trong suốt 100%. */
export const fixSlideXml = (xml: string): string =>
  xml
    .replace(/<a:prstGeom prst="round[^>]*>[\s\S]*?<\/a:prstGeom>/g, (shape) =>
      shape.replace(
        /fmla="val (\d+)"/g,
        (_, value) => `fmla="val ${Math.min(Number(value), MAX_CORNER)}"`,
      ),
    )
    .replace(/<a:blipFill\b[\s\S]*?<\/a:blipFill>/g, (fill) =>
      /<a:alphaModFix amt="0%?"/.test(fill) ? "<a:noFill/>" : fill,
    );
