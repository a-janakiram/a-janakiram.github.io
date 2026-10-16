import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/theme-BIFZfdN3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var THEME_STORAGE_KEY = "theme";
var themeInitScript = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var t=s==='light'||s==='dark'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.toggle('dark',t==='dark');r.style.colorScheme=t;}catch(e){}})();`;
function readStoredTheme() {
	try {
		const value = localStorage.getItem(THEME_STORAGE_KEY);
		return value === "light" || value === "dark" ? value : null;
	} catch {
		return null;
	}
}
function systemTheme() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function getAppliedTheme() {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
function applyTheme(theme, { persist = false, animate = true } = {}) {
	const root = document.documentElement;
	if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		root.classList.add("theme-transition");
		window.setTimeout(() => root.classList.remove("theme-transition"), 400);
	}
	root.classList.toggle("dark", theme === "dark");
	root.style.colorScheme = theme;
	if (persist) try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {}
}
function subscribe(onChange) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"]
	});
	const media = window.matchMedia("(prefers-color-scheme: dark)");
	const onSystemChange = () => {
		if (!readStoredTheme()) applyTheme(systemTheme());
	};
	media.addEventListener("change", onSystemChange);
	const onStorage = (event) => {
		if (event.key === "theme") applyTheme(readStoredTheme() ?? systemTheme(), { animate: false });
	};
	window.addEventListener("storage", onStorage);
	return () => {
		observer.disconnect();
		media.removeEventListener("change", onSystemChange);
		window.removeEventListener("storage", onStorage);
	};
}
function useTheme() {
	return {
		theme: (0, import_react.useSyncExternalStore)(subscribe, getAppliedTheme, () => null),
		toggle: () => applyTheme(getAppliedTheme() === "dark" ? "light" : "dark", { persist: true })
	};
}
//#endregion
export { useTheme as n, themeInitScript as t };
