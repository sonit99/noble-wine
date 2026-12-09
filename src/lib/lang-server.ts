import { cookies } from "next/headers";
import type { Lang } from "./i18n";

export async function getServerLang(): Promise<Lang> {
  const store = await cookies();
  const val = store.get("noble_lang")?.value;
  return val === "en" ? "en" : "vi";
}
