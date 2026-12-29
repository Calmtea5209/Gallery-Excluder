import { getLanguage } from "obsidian";

import { de } from "./de";
import { en, type Messages } from "./en";
import { ja } from "./ja";
import { ko } from "./ko";
import { zhCN } from "./zh-cn";
import { zhTW } from "./zh-tw";

/** Keys are the language codes that Obsidian reports. */
const translations: Partial<Record<string, Messages>> = {
  de,
  en,
  ja,
  ko,
  zh: zhCN,
  "zh-TW": zhTW
};

/** Reads the language on every call because Obsidian sets it at runtime. */
export function messages(): Messages {
  return translations[getLanguage()] ?? en;
}
