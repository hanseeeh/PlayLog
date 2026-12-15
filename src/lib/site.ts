export const REPO_URL = "https://github.com/hanseeeh/PlayLog";
export const ISSUES_URL = `${REPO_URL}/issues/new`;
export const CREATOR_URL = "https://github.com/hanseeeh";

export const SECTIONS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Features", id: "features" },
  { label: "Library", id: "library" },
  { label: "Support", id: "support" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Library", href: "/library" },
  { label: "Support Us", href: "/#support" },
  { label: "Login", href: "/login" },
];

export const USER_LINKS = [
  { label: "All games", href: "/home" },
  { label: "My library", href: "/home/library" },
  { label: "Stats", href: "/home/stats" },
  { label: "Account", href: "/home/account" },
];

export const USER_SHORTCUTS = [
  { label: "Playing", href: "/home/library?status=Playing" },
  { label: "Backlog", href: "/home/library?status=Backlog" },
  { label: "Wishlist", href: "/home/library?status=Wishlist" },
];

export const BUTTON = {
  primary:
    "gradient-3 rounded-full border-2 border-transparent px-7 py-3 text-[15px] font-semibold text-mist shadow-[0_12px_30px_-12px_rgb(0_51_255/0.8)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lilac",
  outline:
    "rounded-full border-2 border-mist/80 px-7 py-3 text-[15px] font-semibold transition-colors hover:border-lilac hover:text-lilac",
};
