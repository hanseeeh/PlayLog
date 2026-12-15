export const NAME_MAX = 24;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

export const PROVIDERS = [
  { id: "google", label: "Google" },
  { id: "twitch", label: "Twitch" },
] as const;

export type Provider = (typeof PROVIDERS)[number];
