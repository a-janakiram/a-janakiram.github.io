import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { M as ArrowUpRight, S as Github, g as Linkedin, h as Mail, t as X, w as Download } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, l as Slot, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as motion, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ContactActions-c03PzpJJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var layers = /* @__PURE__ */ new Map();
var progressListeners = /* @__PURE__ */ new Set();
var observer = null;
var reduceMotion;
var wideScreen;
var frame = 0;
var attached = false;
var isActive = () => !reduceMotion.matches && wideScreen.matches;
function render() {
	frame = 0;
	const active = isActive();
	const viewportHeight = window.innerHeight;
	for (const layer of layers.values()) {
		if (!active) {
			layer.inner.style.transform = "";
			continue;
		}
		if (!layer.visible) continue;
		const box = layer.wrapper.getBoundingClientRect();
		const distance = box.top + box.height / 2 - viewportHeight / 2;
		const offset = Math.max(-layer.max, Math.min(layer.max, -distance * layer.speed));
		layer.inner.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
	}
	if (progressListeners.size) {
		const scrollable = document.documentElement.scrollHeight - viewportHeight;
		const progress = active && scrollable > 0 ? window.scrollY / scrollable : 0;
		progressListeners.forEach((listener) => listener(progress));
	}
}
function schedule() {
	if (!frame) frame = requestAnimationFrame(render);
}
function attach() {
	if (attached) return;
	attached = true;
	reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	wideScreen = window.matchMedia("(min-width: 900px)");
	window.addEventListener("scroll", schedule, { passive: true });
	window.addEventListener("resize", schedule);
	reduceMotion.addEventListener("change", schedule);
	wideScreen.addEventListener("change", schedule);
	observer = new IntersectionObserver((entries) => {
		for (const entry of entries) {
			const layer = layers.get(entry.target);
			if (layer) layer.visible = entry.isIntersecting;
		}
		schedule();
	}, { rootMargin: "200px 0px" });
}
function detachIfIdle() {
	if (!attached || layers.size || progressListeners.size) return;
	attached = false;
	cancelAnimationFrame(frame);
	frame = 0;
	window.removeEventListener("scroll", schedule);
	window.removeEventListener("resize", schedule);
	reduceMotion.removeEventListener("change", schedule);
	wideScreen.removeEventListener("change", schedule);
	observer?.disconnect();
	observer = null;
}
function registerParallaxLayer(wrapper, inner, speed, max) {
	attach();
	layers.set(wrapper, {
		wrapper,
		inner,
		speed,
		max,
		visible: false
	});
	observer?.observe(wrapper);
	schedule();
	return () => {
		observer?.unobserve(wrapper);
		layers.delete(wrapper);
		inner.style.transform = "";
		detachIfIdle();
	};
}
function subscribeScrollProgress(listener) {
	attach();
	progressListeners.add(listener);
	schedule();
	return () => {
		progressListeners.delete(listener);
		detachIfIdle();
	};
}
function Reveal({ children, className = "", delay = 0, rise = 24 }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		initial: reduce ? false : {
			opacity: 0,
			y: rise,
			scale: rise > 24 ? .97 : 1
		},
		whileInView: {
			opacity: 1,
			y: 0,
			scale: 1
		},
		viewport: {
			once: true,
			amount: .1
		},
		transition: {
			duration: .7,
			delay,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children
	});
}
function Tilt({ children, className = "" }) {
	const ref = (0, import_react.useRef)(null);
	const frame = (0, import_react.useRef)(0);
	const interactive = () => window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const onMove = (event) => {
		const el = ref.current;
		if (!el || !interactive()) return;
		const { clientX, clientY } = event;
		cancelAnimationFrame(frame.current);
		frame.current = requestAnimationFrame(() => {
			const box = el.getBoundingClientRect();
			const px = (clientX - box.left) / box.width;
			const py = (clientY - box.top) / box.height;
			el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
			el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
			el.style.setProperty("--tx", ((px - .5) * 2).toFixed(3));
			el.style.setProperty("--ty", ((py - .5) * 2).toFixed(3));
		});
	};
	const onLeave = () => {
		cancelAnimationFrame(frame.current);
		const el = ref.current;
		if (!el) return;
		el.style.setProperty("--tx", "0");
		el.style.setProperty("--ty", "0");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		ref,
		className: `tilt ${className}`,
		"data-cursor": "explore",
		onPointerMove: onMove,
		onPointerLeave: onLeave,
		children
	});
}
function Parallax({ children, className = "", speed = .08, max = 120 }) {
	const wrapper = (0, import_react.useRef)(null);
	const inner = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!wrapper.current || !inner.current) return;
		return registerParallaxLayer(wrapper.current, inner.current, speed, max);
	}, [speed, max]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: wrapper,
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: inner,
			className: "parallax-layer",
			children
		})
	});
}
function AmbientBackground() {
	const first = (0, import_react.useRef)(null);
	const second = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => subscribeScrollProgress((progress) => {
		if (first.current) first.current.style.transform = `translate3d(${(progress * 6).toFixed(2)}vw, ${(progress * -22).toFixed(2)}vh, 0)`;
		if (second.current) second.current.style.transform = `translate3d(${(progress * -8).toFixed(2)}vw, ${(progress * 16).toFixed(2)}vh, 0)`;
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ambient",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			ref: first,
			className: "ambient-glow ambient-glow-a"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			ref: second,
			className: "ambient-glow ambient-glow-b"
		})]
	});
}
function useScatter(ref) {
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const section = el.closest("section") ?? el;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
		let frame = 0;
		const update = () => {
			frame = 0;
			if (reduce.matches) {
				el.style.setProperty("--so", "0");
				return;
			}
			const viewport = window.innerHeight;
			const raw = (viewport * .8 - section.getBoundingClientRect().bottom) / (viewport * .55);
			const p = Math.min(Math.max(raw, 0), 1);
			el.style.setProperty("--so", (1 - (1 - p) * (1 - p)).toFixed(3));
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		schedule();
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [ref]);
}
function Cursor() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const cursor = ref.current;
		if (!cursor) return;
		const move = (event) => {
			const target = event.target instanceof Element ? event.target.closest("a, button, summary, [data-cursor]") : null;
			cursor.style.opacity = "1";
			cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
			cursor.dataset["active"] = target ? "true" : "false";
			cursor.dataset["explore"] = target?.closest("[data-cursor=\"explore\"]") ? "true" : "false";
		};
		const leave = () => {
			cursor.style.opacity = "0";
		};
		window.addEventListener("pointermove", move);
		document.addEventListener("pointerleave", leave);
		return () => {
			window.removeEventListener("pointermove", move);
			document.removeEventListener("pointerleave", leave);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: "custom-cursor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OPEN" })
	});
}
function Counter({ value, prefix = "", suffix = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [count, setCount] = (0, import_react.useState)(value);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		setCount(0);
		let frame = 0;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			observer.disconnect();
			const start = performance.now();
			const tick = (time) => {
				const progress = Math.min((time - start) / 1100, 1);
				setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
				if (progress < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		}, { threshold: .5 });
		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		"aria-label": `${prefix}${value}${suffix}`,
		children: [
			prefix,
			count,
			suffix
		]
	});
}
function SlideText({ segments, by = "word", step = 70, delay = 0, when = "load", className = "", as: Tag = "span" }) {
	const ref = (0, import_react.useRef)(null);
	const [seen, setSeen] = (0, import_react.useState)(when === "load");
	(0, import_react.useEffect)(() => {
		if (when !== "view") return;
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setSeen(true);
				observer.disconnect();
			}
		}, { threshold: .3 });
		observer.observe(el);
		return () => observer.disconnect();
	}, [when]);
	let index = 0;
	const label = segments.map((s) => s.text).join("").replace(/\s+/g, " ").trim();
	const pieces = (segment) => {
		return (by === "char" ? Array.from(segment.text) : segment.text.split(/(\s+)/)).map((unit, i) => {
			if (unit.includes("\n")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}, i);
			if (/^\s+$/.test(unit)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: " " }, i);
			if (!unit) return null;
			const order = index++;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "slide-mask",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `slide-inner ${segment.className ?? ""}`,
					style: { animationDelay: `${delay + order * step}ms` },
					children: unit
				})
			}, i);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
		ref,
		className: `${className} ${when === "view" ? "slide-view" : ""} ${seen ? "is-seen" : ""}`,
		"aria-label": label,
		children: segments.map((segment, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			children: pieces(segment)
		}, i))
	});
}
function ContactActions({ compact = false, resumeOnly = false }) {
	const [config, setConfig] = (0, import_react.useState)(null);
	const [missing, setMissing] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		fetch("/portfolio-config.json", { signal: controller.signal }).then((r) => r.json()).then(setConfig).catch(() => {});
		return () => controller.abort();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `contact-actions ${compact ? "compact" : ""}`,
		children: (resumeOnly ? [{
			key: "resume",
			label: "Download Resume",
			icon: Download
		}] : [
			{
				key: "email",
				label: "Get in Touch",
				icon: Mail
			},
			{
				key: "linkedin",
				label: "LinkedIn",
				icon: Linkedin
			},
			{
				key: "github",
				label: "GitHub",
				icon: Github
			},
			{
				key: "resume",
				label: "Download Resume",
				icon: Download
			}
		]).map(({ key, label, icon: Icon }, i) => {
			const raw = config?.[key];
			const url = raw && (key === "email" ? `mailto:${raw}` : raw);
			return url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: i === 0 && !resumeOnly ? "default" : "outline",
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: url,
					target: key === "email" || key === "resume" ? void 0 : "_blank",
					rel: "noopener noreferrer",
					download: key === "resume",
					children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})]
				})
			}, key) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: i === 0 && !resumeOnly ? "default" : "outline",
				size: "lg",
				onClick: () => setMissing(label),
				children: [label, key === "email" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})]
			}, key);
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: Boolean(missing),
		onOpenChange: (open) => {
			if (!open) setMissing(null);
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: missing === "Download Resume" ? "Resume coming soon" : "Contact details coming soon" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: missing === "Download Resume" ? "Janakiram’s resume has not been added yet." : "This profile’s contact destination has not been added yet." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: () => setMissing(null),
			children: "Close"
		})] })
	})] });
}
//#endregion
export { Cursor as a, DialogDescription as c, Parallax as d, Reveal as f, useScatter as h, Counter as i, DialogHeader as l, Tilt as m, Button as n, Dialog as o, SlideText as p, ContactActions as r, DialogContent as s, AmbientBackground as t, DialogTitle as u };
