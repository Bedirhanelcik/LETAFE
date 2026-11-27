import type { Locale } from "../config";
import en, { type Dictionary } from "./en";
import fr from "./fr";
import tr from "./tr";

export type { Dictionary };

export const DICTIONARIES: Record<Locale, Dictionary> = { en, tr, fr };
