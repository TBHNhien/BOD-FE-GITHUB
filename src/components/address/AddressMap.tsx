"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { hasDifferentProvinceInInput, reverseLocation } from "./helper";

declare global {
  interface Window {
    vietmapgl: any;
  }
}

export interface SuggestionItem {
  ref_id: string;
  name?: string;
  address?: string;
  display?: string;
}

type SelectLocationPayload = {
  lat: number;
  lng: number;
  fullAddress: string;
  province?: {
    id?: number;
    name?: string;
    fullName?: string;
  };
  ward?: {
    id?: number;
    name?: string;
    fullName?: string;
  };
};

interface AddressMapProps {
  value: string;
  province?: string;
  ward?: string;
  provinceCode?: string | null;
  wardCode?: string | null;
  disabled?: boolean;
  height?: number | string;
  lat?: string;
  lng?: string;
  onSelect: (payload: SelectLocationPayload) => void;
  onReverseInvalid?: (message: string) => void;
}

const DEFAULT_CENTER = {
  lat: 10.762622,
  lng: 106.660172,
};

const normalizeSuggestion = (item: any): SuggestionItem => {
  const src = item?.data_new || item;

  return {
    ref_id: src?.ref_id || item?.ref_id,
    name: src?.name,
    address: src?.address,
    display: src?.display,
  };
};

const getNumber = (value: unknown): number | null => {
  if (typeof value === "number" && !Number.isNaN(value)) return value;

  if (typeof value === "string") {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) return parsed;
  }

  return null;
};

export default function AddressMap(props: AddressMapProps) {
  const {
    value,
    province,
    ward,
    provinceCode,
    wardCode,
    lat,
    lng,
    disabled = false,
    height = "180px",
    onSelect,
    onReverseInvalid,
  } = props;
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const skipNextSearchRef = useRef(false);

  const [position, setPosition] = useState(DEFAULT_CENTER);
  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emptyMessage, setEmptyMessage] = useState("");

  const onSelectRef = useRef(onSelect);
  const onReverseInvalidRef = useRef(onReverseInvalid);
  const positionRef = useRef(position);

  const mapStyleUrl = useMemo(() => {
    return `https://maps.vietmap.vn/maps/styles/tm/style.json?apikey=${process.env.NEXT_PUBLIC_VIETMAP_API_KEY}`;
  }, []);
  useEffect(() => {
    const nextLat = getNumber(lat);
    const nextLng = getNumber(lng);

    if(nextLat === null || nextLng === null)
      return;
    if(!mapInstanceRef.current || !markerRef.current)
      return;
    setPosition({
      lat: nextLat,
      lng: nextLng
    });
    markerRef.current.setLngLat([nextLng, nextLat]);
    mapInstanceRef.current.flyTo({
      center: [nextLng, nextLat],
      zoom: 17
    })
  }, [lat, lng])
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    onReverseInvalidRef.current = onReverseInvalid;
  }, [onReverseInvalid]);

  useEffect(() => {
    positionRef.current = position;
}, [position]);
  useEffect(() => {
    let mounted = true;

    const loadMap = async () => {
      try {
        if (!document.getElementById("vietmap-gl-css")) {
          const link = document.createElement("link");
          link.id = "vietmap-gl-css";
          link.rel = "stylesheet";
          link.href ="https://unpkg.com/@vietmap/vietmap-gl-js@6.0.1/dist/vietmap-gl.css";
          document.head.appendChild(link);
        }

        if (!window.vietmapgl) {
          await new Promise<void>((resolve, reject) => {
            const existing = document.getElementById("vietmap-gl-script");
            if (existing) {
              const waitUntilReady = () => {
                if (window.vietmapgl) resolve();
                else setTimeout(waitUntilReady, 100);
              };
              waitUntilReady();
              return;
            }

            const script = document.createElement("script");
            script.id = "vietmap-gl-script";
            script.src ="https://unpkg.com/@vietmap/vietmap-gl-js@6.0.1/dist/vietmap-gl.js";
            script.onload = () => resolve();
            script.onerror = () =>
              reject(new Error("Failed to load Vietmap GL"));
            document.body.appendChild(script);
          });
        }

        if (!mounted || !mapContainerRef.current || mapInstanceRef.current) {
          return;
        }

        const map = new window.vietmapgl.Map({
          container: mapContainerRef.current,
          style: mapStyleUrl,
          center: [DEFAULT_CENTER.lng, DEFAULT_CENTER.lat],
          zoom: 15,
        });

        const marker = new window.vietmapgl.Marker()
          .setLngLat([DEFAULT_CENTER.lng, DEFAULT_CENTER.lat])
          .addTo(map);

        map.on("click", async(e: any) => {
          // const lng = e.lngLat.lng;
          // const lat = e.lngLat.lat;

          // setPosition({ lat, lng });
          // marker.setLngLat([lng, lat]);
          const lng = e.lngLat.lng;
          const lat = e.lngLat.lat;

          try {
            setEmptyMessage("");
            setLoading(true);

            const data = await reverseLocation(lat, lng);
            setPosition({ lat, lng })
            marker.setLngLat([lng, lat]);
            const provinceBoundary = data.boundaries?.find(
              (item: any) => Number(item.type) === 0
            );

            const wardBoundary = data.boundaries?.find(
              (item: any) => Number(item.type) === 2
            );
            skipNextSearchRef.current = true;
            onSelectRef.current({
              lat: data.lat ?? lat,
              lng: data.lng ?? lng,
              fullAddress: data.fullAddress,
              province: provinceBoundary
                ? {
                    id: provinceBoundary.id,
                    name: provinceBoundary.name,
                    fullName: provinceBoundary.full_name,
                  }
                : undefined,
              ward: wardBoundary
                ? {
                    id: wardBoundary.id,
                    name: wardBoundary.name,
                    fullName: wardBoundary.full_name,
                  }
                : undefined,
            });
            setOpenDropdown(false);
            setSuggestions([]);
          } catch (error) {
            marker.setLngLat([positionRef.current.lng, positionRef.current.lat]);
            const message = error instanceof Error && error.message === "Selected location is outside Hồ Chí Minh" ? "Vui lòng chọn vị trí nằm trong TP. Hồ Chí Minh" : "Không thể lấy địa chỉ từ vị trí đã chọn";
            setEmptyMessage(message);
            setOpenDropdown(true);
            onReverseInvalidRef.current?.(message);
          } finally{
            setLoading(false)
          }
        });

        mapInstanceRef.current = map;
        markerRef.current = marker;
      } catch (error) {
        console.error("Load Vietmap failed:", error);
      }
    };

    loadMap();

    return () => {
      mounted = false;
      markerRef.current?.remove?.();
      mapInstanceRef.current?.remove?.();
      markerRef.current = null;
      mapInstanceRef.current = null;
    };
  }, [mapStyleUrl]);

  useEffect(() => {
    if (disabled) {
      setSuggestions([]);
      setOpenDropdown(false);
      setEmptyMessage("");
      setLoading(false);
      return;
    }

    const trimmedValue = value?.trim();

    if (!trimmedValue || trimmedValue.length < 2) {
      setSuggestions([]);
      setOpenDropdown(false);
      setEmptyMessage("");
      setLoading(false);
      return;
    }

    if (hasDifferentProvinceInInput(trimmedValue, province)) {
      setSuggestions([]);
      setEmptyMessage(
        `Không tìm thấy địa chỉ với Tỉnh/Thành ${province || ""}`
      );
      setOpenDropdown(true);
      setLoading(false);
      return;
    }

    if (skipNextSearchRef.current) {
      skipNextSearchRef.current = false;
      return;
    }

    setSuggestions([]);
    setOpenDropdown(true);
    setLoading(true);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const query = [trimmedValue, ward, province]
          .filter(Boolean)
          .join(", ");

        const params = new URLSearchParams({
          q: query,
          focus: `${position.lat},${position.lng}`,
          admin_new: "true",
        });

        if (provinceCode) {
          params.set("cityId", String(provinceCode));
        }

        if (wardCode) {
          params.set("wardId", String(wardCode));
        }

        const res = await fetch(`/api/vietmap/geocode?${params.toString()}`);
        const json = await res.json();

        const rawItems: any[] = Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json)
            ? json
            : [];

        const items = rawItems.map(normalizeSuggestion);

        setSuggestions(items);
        setEmptyMessage(
          items.length === 0
            ? `Không tìm thấy địa chỉ với Tỉnh/Thành ${province || ""}${
                ward ? `, Phường/Xã ${ward}` : ""
              }`
            : ""
        );
      } catch (error) {
        console.error("Autocomplete error:", error);
        setSuggestions([]);
        setEmptyMessage("Không thể tìm địa chỉ. Vui lòng thử lại.");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [
    value,
    province,
    ward,
    provinceCode,
    wardCode,
    disabled,
    position.lat,
    position.lng,
  ]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelectSuggestion = async (item: SuggestionItem) => {
    try {
      skipNextSearchRef.current = true;
      setOpenDropdown(false);
      setSuggestions([]);
      setEmptyMessage("");

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      const res = await fetch(
        `/api/vietmap/place?refid=${encodeURIComponent(item.ref_id)}`
      );
      const json = await res.json();

      const lat =
        getNumber(json?.lat) ??
        getNumber(json?.data?.lat) ??
        getNumber(json?.result?.lat) ??
        getNumber(json?.geometry?.coordinates?.[1]);

      const lng =
        getNumber(json?.lng) ??
        getNumber(json?.data?.lng) ??
        getNumber(json?.result?.lng) ??
        getNumber(json?.geometry?.coordinates?.[0]);

      const fullAddress =
        item.display ||
        item.address ||
        json?.display ||
        json?.address ||
        json?.result?.display ||
        json?.result?.address ||
        json?.data?.display ||
        json?.data?.address ||
        item.name ||
        value;

      const finalLat = lat ?? DEFAULT_CENTER.lat;
      const finalLng = lng ?? DEFAULT_CENTER.lng;

      setPosition({
        lat: finalLat,
        lng: finalLng,
      });

      markerRef.current?.setLngLat([finalLng, finalLat]);
      mapInstanceRef.current?.flyTo({
        center: [finalLng, finalLat],
        zoom: 17,
      });

      onSelect({
        lat: finalLat,
        lng: finalLng,
        fullAddress,
      });
    } catch (error) {
      console.error("Place error:", error);
      skipNextSearchRef.current = false;
      setEmptyMessage("Không thể lấy tọa độ địa chỉ. Vui lòng thử lại.");
      setOpenDropdown(true);
    }
  };

  return (
    <div className="w-full" ref={dropdownRef}>
      <div className="relative mt-2">
        <AnimatePresence>
          {openDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute left-0 right-0 top-0 z-50 max-h-72 overflow-auto rounded-[8px] border border-[#E5E5E5] bg-white shadow-lg"
            >
              {loading && value?.trim().length >= 2 && !disabled ? (
                <div className="px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-[#EB5E25]" />
                  Đang tìm địa chỉ...
                </div>
              ) : suggestions.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500">
                  {emptyMessage || "Không có kết quả"}
                </div>
              ) : (
                suggestions.map((item, index) => (
                  <motion.button
                    key={`${item.ref_id}-${index}`}
                    type="button"
                    whileTap={{ scale: 0.995 }}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectSuggestion(item)}
                    className="block w-full border-b border-[#E5E5E5] px-4 py-3 text-left hover:opacity-85"
                  >
                    <div className="text-sm font-medium text-[#0A0A0A]">
                      {item.name || "Địa điểm"}
                    </div>
                    <div className="text-sm text-gray-500">
                      {item.display || item.address}
                    </div>
                  </motion.button>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div
        ref={mapContainerRef}
        className="mt-2 w-full overflow-hidden rounded-[8px] border border-[#E5E5E5]"
        style={{ height }}
      />
    </div>
  );
}