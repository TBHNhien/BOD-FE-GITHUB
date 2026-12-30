import assert from "node:assert/strict";
import { test } from "node:test";
import { fixSlideXml } from "../src/features/accounting-documents/utils/slide-xml.utils.ts";

const shape = (value: number) =>
  `<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ${value}"/></a:avLst></a:prstGeom>`;

test("góc bo vượt mức được đưa về mức tối đa, góc hợp lệ và hình khác giữ nguyên", () => {
  assert.equal(fixSlideXml(shape(147059)), shape(50000));
  assert.equal(fixSlideXml(shape(6422)), shape(6422));
  const arrow = shape(147059).replace("roundRect", "rightArrow");
  assert.equal(fixSlideXml(arrow), arrow);
  const plain = '<a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom>';
  assert.equal(fixSlideXml(plain + arrow), plain + arrow);
});

test("chỉ bỏ ảnh nền trong suốt hoàn toàn", () => {
  const fill = (alpha: string) =>
    `<a:blipFill><a:blip r:embed="rId3">${alpha}</a:blip></a:blipFill>`;
  const hidden = fill('<a:alphaModFix amt="0"/>');
  const faded = fill('<a:alphaModFix amt="50000"/>');
  assert.equal(fixSlideXml(faded + hidden + fill("")), faded + "<a:noFill/>" + fill(""));
});
