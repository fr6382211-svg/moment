import { useEffect, useState } from "react";

export type DeviceType = "mobile" | "desktop";
export type OrientationType = "portrait" | "landscape";

export interface DeviceMode {
  device: DeviceType;
  orientation: OrientationType;
  isMobile: boolean;
  isDesktop: boolean;
  width: number;
}

const MOBILE_UA_REGEX = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i;

function detectDeviceMode(): DeviceMode {
  if (typeof window === "undefined") {
    return {
      device: "desktop",
      orientation: "landscape",
      isMobile: false,
      isDesktop: true,
      width: 1280,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const ua = navigator.userAgent || "";
  const isMobileUa = MOBILE_UA_REGEX.test(ua);
  const isCoarsePointer =
    typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;

  const isMobile = width <= 820 || (isMobileUa && width <= 960) || (isCoarsePointer && width <= 860);
  const device: DeviceType = isMobile ? "mobile" : "desktop";
  const orientation: OrientationType = height >= width ? "portrait" : "landscape";

  return {
    device,
    orientation,
    isMobile,
    isDesktop: !isMobile,
    width,
  };
}

function applyDeviceDataset(mode: DeviceMode) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.device = mode.device;
  document.documentElement.dataset.orientation = mode.orientation;
}

export function useDeviceMode(): DeviceMode {
  const [mode, setMode] = useState<DeviceMode>(() => {
    const initial = detectDeviceMode();
    applyDeviceDataset(initial);
    return initial;
  });

  useEffect(() => {
    const update = () => {
      const next = detectDeviceMode();
      applyDeviceDataset(next);
      setMode((prev) =>
        prev.device === next.device &&
        prev.orientation === next.orientation &&
        prev.width === next.width
          ? prev
          : next
      );
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("orientationchange", update, { passive: true });

    const pointerQuery =
      typeof window.matchMedia === "function" ? window.matchMedia("(pointer: coarse)") : null;
    if (pointerQuery?.addEventListener) {
      pointerQuery.addEventListener("change", update);
    }

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      if (pointerQuery?.removeEventListener) {
        pointerQuery.removeEventListener("change", update);
      }
    };
  }, []);

  return mode;
}
