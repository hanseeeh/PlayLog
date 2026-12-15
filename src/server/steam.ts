import "server-only";
import { toWords } from "@/lib/words";

const ITEMS_URL = "https://api.steampowered.com/IStoreBrowseService/GetItems/v1/";
const SEARCH_URL = "https://store.steampowered.com/api/storesearch/";
const ASSETS_URL = "https://shared.akamai.steamstatic.com/store_item_assets/";

type StoreItems = {
  response: {
    store_items?: {
      assets?: { asset_url_format?: string; library_capsule?: string; library_capsule_2x?: string };
    }[];
  };
};

type StoreSearch = { items?: { id: number; name: string }[] };

async function request<T>(url: string, params: Record<string, string>): Promise<T> {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`Steam responded with ${response.status}`);
  return response.json();
}

export async function findSteamApp(title: string): Promise<number | null> {
  const name = toWords(title).join(" ");
  if (!name) return null;
  for (const term of new Set([title, name])) {
    const { items } = await request<StoreSearch>(SEARCH_URL, { term, l: "english", cc: "US" });
    const match = items?.find((item) => toWords(item.name).join(" ") === name);
    if (match) return match.id;
  }
  return null;
}

export async function getSteamCover(appId: number): Promise<string | null> {
  const input = {
    ids: [{ appid: appId }],
    context: { language: "english", country_code: "US" },
    data_request: { include_assets: true },
  };
  const { response } = await request<StoreItems>(ITEMS_URL, { input_json: JSON.stringify(input) });
  const assets = response.store_items?.[0]?.assets;
  const file = assets?.library_capsule_2x ?? assets?.library_capsule;
  if (!file || !assets?.asset_url_format) return null;
  return ASSETS_URL + assets.asset_url_format.split("?")[0].replace("${FILENAME}", file);
}
