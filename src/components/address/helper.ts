import { SuggestionItem } from "./AddressMap";

const VIETNAM_PROVINCES = [
  "ho chi minh",
  "ha noi",
  "da nang",
  "hai phong",
  "can tho",
  "hue",
  "an giang",
  "bac ninh",
  "ca mau",
  "cao bang",
  "dak lak",
  "dien bien",
  "dong nai",
  "dong thap",
  "gia lai",
  "ha tinh",
  "hung yen",
  "khanh hoa",
  "lai chau",
  "lam dong",
  "lang son",
  "lao cai",
  "nghe an",
  "ninh binh",
  "phu tho",
  "quang ngai",
  "quang ninh",
  "quang tri",
  "son la",
  "tay ninh",
  "thai nguyen",
  "thanh hoa",
  "tuyen quang",
  "vinh long",
];

export const normalizeText = (value?: string) =>
    value
        ?.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\b(tp|thanh pho|tinh|quan|q|phuong|p|xa|huyen|thi xa)\b/g, "")
        .replace(/[.,]/g, " ")
        .replace(/\s+/g, " ")
        .trim() || "";

export const hasDifferentProvinceInInput = (input: string, selectedProvince?: string) => {
    const normalizedInput = normalizeText(input);
    const normalizedSelectedProvince = normalizeText(selectedProvince);

    if (!normalizedInput || !normalizedSelectedProvince) 
        return false;

    return VIETNAM_PROVINCES.some((province) => normalizedInput.includes(province) && province !== normalizedSelectedProvince);
};

export const isSuggestionMatched = (item: SuggestionItem, province?: string, ward?: string) => {
  const text = normalizeText(
    [item.name, item.display, item.address].filter(Boolean).join(" ")
  );

  const normalizedProvince = normalizeText(province);
  const normalizedWard = normalizeText(ward);

  if (normalizedProvince && !text.includes(normalizedProvince)) 
    return false;
  if (normalizedWard && !text.includes(normalizedWard)) 
    return false;
  return true;
};

export const reverseLocation = async(lat: number, lng: number) => {
  const res = await fetch(
    `/api/vietmap/reverse?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}`
  );
  const json = await res.json();

  if(!res.ok || !json?.isValid){
    throw new Error(json?.message || "Vị trí không hợp lệ");
  }

  return json.data;
}