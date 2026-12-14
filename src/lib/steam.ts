export const STEAM_CDN = "https://shared.steamstatic.com/store_item_assets/steam/apps";

export function steamCover(appId: number) {
  return `${STEAM_CDN}/${appId}/library_600x900.jpg`;
}

export function steamLogo(appId: number) {
  return `${STEAM_CDN}/${appId}/logo.png`;
}

export function steamHeader(appId: number) {
  return `${STEAM_CDN}/${appId}/header.jpg`;
}

export function steamStoreUrl(appId: number) {
  return `https://store.steampowered.com/app/${appId}`;
}
