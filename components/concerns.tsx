import {
  CircleHalf,
  Drop,
  DotsNine,
  Eye,
  Grains,
  Sparkle,
  Sun,
  Waves,
  type Icon,
} from "@phosphor-icons/react";
import { concernLabel, regionLabel } from "@/lib/skin";
import type { Dictionary } from "@/lib/i18n/dictionaries";

/**
 * Presentation data for each concern the analysis returns. Names and descriptions live in
 * the dictionaries (`t.concerns`); this file only maps concern keys to icons.
 * Descriptive only: nothing here is a score or a result.
 */
export type ConcernKey = keyof Dictionary["concerns"];

export const CONCERN_ORDER: { key: ConcernKey; icon: Icon }[] = [
  { key: "texture", icon: Grains },
  { key: "pore", icon: DotsNine },
  { key: "redness", icon: CircleHalf },
  { key: "dark_circle", icon: Eye },
  { key: "wrinkle", icon: Waves },
  { key: "moisture", icon: Drop },
  { key: "radiance", icon: Sun },
  { key: "oiliness", icon: Sparkle },
];

/** Maps an API concern type (e.g. `hd_moisture`, `dark_circle_v2`) to its dictionary key. */
export function concernKey(type: string): ConcernKey | undefined {
  const key = type.replace(/^hd_/, "").replace(/_v\d+$/, "");
  return CONCERN_ORDER.find((c) => c.key === key)?.key;
}

export function concernIcon(type: string): Icon {
  const key = concernKey(type);
  return CONCERN_ORDER.find((c) => c.key === key)?.icon ?? Sparkle;
}

/** Localized concern name, falling back to the API-derived English label for unknown types. */
export function concernName(t: Dictionary, type: string) {
  const key = concernKey(type);
  return key ? t.concerns[key].name : concernLabel(type);
}

export function concernDescription(t: Dictionary, type: string) {
  const key = concernKey(type);
  return key ? t.concerns[key].description : undefined;
}

/** Localized facial-region name, falling back to the API-derived English label. */
export function regionName(t: Dictionary, region: string | null) {
  const key = (region ?? "whole") as keyof Dictionary["regions"];
  return key in t.regions ? t.regions[key] : regionLabel(region);
}
