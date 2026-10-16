export type SiteTheme = 'dark' | 'light';

export function resolveTheme(saved: string | null, system: SiteTheme): SiteTheme {
  if (saved === 'dark' || saved === 'light') return saved;
  return system;
}

export function themeBootstrapScript(): string {
  return `(()=>{try{const saved=localStorage.getItem("janakiram-theme");const system=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=(${resolveTheme.toString()})(saved,system)}catch{document.documentElement.dataset.theme="dark"}})();`;
}