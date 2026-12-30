import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { A as Braces, M as ArrowUpRight, P as ArrowDown, T as CodeXml, c as Sparkles, f as Moon, m as Menu, o as Terminal, s as Sun, t as X, u as Server, y as LayoutDashboard } from "../_libs/lucide-react.mjs";
import { a as Cursor, n as Button, p as SlideText, r as ContactActions, t as AmbientBackground } from "./ContactActions-c03PzpJJ.mjs";
import { n as useTheme } from "./theme-BIFZfdN3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Agmntkam.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var POINTER_RANGE = 72;
var HOLD_SCREENS = .9;
var SCROLL_FACTOR = .22;
function HeroStage({ children }) {
	const stage = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const root = stage.current;
		if (!root) return;
		const layers = Array.from(root.querySelectorAll("[data-depth]")).map((el) => ({
			el,
			depth: Number(el.dataset["depth"] ?? 0)
		}));
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
		const finePointer = window.matchMedia("(pointer: fine)");
		const wide = window.matchMedia("(min-width: 900px)");
		const pinned = window.matchMedia("(min-width: 900px) and (min-height: 700px)");
		const hero = root.closest(".hero");
		const target = {
			x: 0,
			y: 0
		};
		const current = {
			x: 0,
			y: 0
		};
		let visible = true;
		let frame = 0;
		let last = 0;
		const apply = (time) => {
			frame = 0;
			const enabled = !reduce.matches;
			const scroll = enabled && wide.matches ? Math.min(window.scrollY, window.innerHeight) : 0;
			if (hero) {
				const vh = window.innerHeight;
				const hold = enabled ? vh * HOLD_SCREENS : 0;
				const covered = pinned.matches ? Math.min(Math.max((window.scrollY - hold) / vh, 0), 1) : 0;
				hero.style.setProperty("--hp", enabled ? covered.toFixed(3) : "0");
				const opened = Math.min(window.scrollY / (window.innerHeight * .5), 1);
				const eased = (1 - (1 - opened) * (1 - opened)).toFixed(3);
				hero.style.setProperty("--ho", enabled && pinned.matches ? eased : "0");
				hero.style.setProperty("--hj", enabled && pinned.matches ? eased : "1");
				hero.classList.toggle("is-covered", pinned.matches && window.scrollY > hold + vh * 1.05);
			}
			const dt = last ? Math.min((time - last) / 1e3, .1) : .016;
			last = time;
			const ease = 1 - Math.exp(-dt * 5);
			current.x += (target.x - current.x) * ease;
			current.y += (target.y - current.y) * ease;
			root.style.setProperty("--px", enabled ? current.x.toFixed(3) : "0");
			root.style.setProperty("--py", enabled ? current.y.toFixed(3) : "0");
			for (const { el, depth } of layers) {
				if (!enabled) {
					el.style.transform = "";
					continue;
				}
				const x = -current.x * depth * POINTER_RANGE;
				const y = -current.y * depth * POINTER_RANGE * .6 + scroll * (.35 - depth * .6) * SCROLL_FACTOR * 4;
				el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
			}
			const settled = Math.abs(target.x - current.x) < .002 && Math.abs(target.y - current.y) < .002;
			if (visible && !settled) frame = requestAnimationFrame(apply);
			else last = 0;
		};
		const schedule = () => {
			if (visible && !frame) frame = requestAnimationFrame(apply);
		};
		const onPointer = (event) => {
			if (!finePointer.matches || reduce.matches) return;
			target.x = (event.clientX / window.innerWidth - .5) * 2;
			target.y = (event.clientY / window.innerHeight - .5) * 2;
			schedule();
		};
		const observer = new IntersectionObserver(([entry]) => {
			visible = Boolean(entry?.isIntersecting);
			if (visible) schedule();
		});
		observer.observe(root);
		window.addEventListener("pointermove", onPointer, { passive: true });
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		schedule();
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("pointermove", onPointer);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
			layers.forEach(({ el }) => el.style.transform = "");
			hero?.style.removeProperty("--hp");
			hero?.style.removeProperty("--ho");
			hero?.style.removeProperty("--hj");
			hero?.classList.remove("is-covered");
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: stage,
		className: "hero-stage",
		children
	});
}
var codeRows = [
	[
		0,
		46,
		"a"
	],
	[
		12,
		70,
		"b"
	],
	[
		12,
		54,
		"c"
	],
	[
		24,
		78,
		"a"
	],
	[
		12,
		40,
		"b"
	],
	[
		0,
		62,
		"c"
	],
	[
		12,
		34,
		"a"
	]
];
function CodeFace() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "face-dots",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "face-code",
		children: codeRows.map(([indent, width, tone], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
			className: `tone-${tone}`,
			style: {
				marginLeft: `${indent}%`,
				width: `${width}%`
			}
		}, i))
	})] });
}
function IconFace({ icon, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "face-icon",
		children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: label })]
	});
}
function HeroCore() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "core-scene",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "core-heart" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "core-cube",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-front",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeFace, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-back",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFace, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {}),
						label: "api"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-right",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFace, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {}),
						label: "ui"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-left",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFace, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Server, {}),
						label: "server"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-top",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFace, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
						label: "ai"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "core-face face-bottom",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconFace, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {}),
						label: "build"
					})
				})
			]
		})]
	});
}
var glyphs = [
	{
		className: "glyph-a",
		scatter: {
			dx: -420,
			dy: -260,
			rot: -25
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, {})
	},
	{
		className: "glyph-b",
		scatter: {
			dx: 380,
			dy: -300,
			rot: 30
		},
		text: true,
		children: "</>"
	},
	{
		className: "glyph-c",
		scatter: {
			dx: 460,
			dy: -40,
			rot: 40
		},
		size: 42,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
	},
	{
		className: "glyph-f",
		scatter: {
			dx: 300,
			dy: 340,
			rot: -20
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {})
	}
];
function Glyphs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: glyphs.map(({ className, scatter, size, children, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `glyph ${className}`,
		style: {
			"--dx": `${scatter.dx}px`,
			"--dy": `${scatter.dy}px`,
			"--rot": `${scatter.rot}deg`,
			"--size": `${size ?? 54}px`
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `glyph-chip ${text ? "glyph-text" : ""}`,
			children
		})
	}, className)) });
}
function ThemeToggle() {
	const { theme, toggle } = useTheme();
	const label = theme ? `Switch to ${theme === "dark" ? "light" : "dark"} theme` : "Toggle color theme";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "theme-toggle",
		"aria-label": label,
		title: label,
		onClick: toggle,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
			className: "theme-icon theme-icon-sun",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
			className: "theme-icon theme-icon-moon",
			"aria-hidden": "true"
		})]
	});
}
var INTRO_MS = 1700;
function Loader() {
	const [done, setDone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setDone(true);
			return;
		}
		const timer = window.setTimeout(() => setDone(true), 2600);
		return () => window.clearTimeout(timer);
	}, []);
	if (done) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "loader",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "loader-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
					as: "p",
					className: "loader-name",
					by: "char",
					step: 45,
					delay: 80,
					segments: [{ text: "Janakiram" }]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "loader-role",
					children: "Full-stack developer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "loader-track",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				})
			]
		})
	});
}
var Sections = (0, import_react.lazy)(() => import("./Sections-DEO_7qa0.mjs"));
var links = [
	["About", "about"],
	["Work", "work"],
	["Toolkit", "skills"],
	["AI", "ai"],
	["Experience", "experience"]
];
function Portfolio() {
	const [lower, setLower] = (0, import_react.useState)(false);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("home");
	const sentinel = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = sentinel.current;
		if (!el) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setLower(true);
				observer.disconnect();
			}
		}, { rootMargin: "500px" });
		observer.observe(el);
		const timeout = setTimeout(() => setLower(true), 2200);
		return () => {
			observer.disconnect();
			clearTimeout(timeout);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!lower) return;
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
		}, { rootMargin: "-20% 0px -65% 0px" });
		const timer = setTimeout(() => document.querySelectorAll("section[id]").forEach((el) => observer.observe(el)), 300);
		return () => {
			clearTimeout(timer);
			observer.disconnect();
		};
	}, [lower]);
	(0, import_react.useEffect)(() => {
		const key = (e) => {
			if (e.key === "Escape") setMenu(false);
		};
		window.addEventListener("keydown", key);
		return () => window.removeEventListener("keydown", key);
	}, []);
	const navigate = () => {
		setLower(true);
		setMenu(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "skip-link",
			href: "#main",
			children: "Skip to content"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "site-header",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#home",
					className: "wordmark",
					"aria-label": "Janakiram home",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {}),
						"JANAKIRAM",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					id: "main-navigation",
					className: menu ? "main-nav is-open" : "main-nav",
					"aria-label": "Main navigation",
					children: [links.map(([label, id]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${id}`,
						className: active === id ? "active" : "",
						"aria-current": active === id ? "true" : void 0,
						onClick: navigate,
						children: label
					}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#contact",
						className: "nav-contact",
						onClick: navigate,
						children: ["Say hello ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "header-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "menu-toggle",
						"aria-label": menu ? "Close navigation" : "Open navigation",
						"aria-expanded": menu,
						"aria-controls": "main-navigation",
						onClick: () => setMenu(!menu),
						children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			id: "main",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hero-track",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero",
					id: "home",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(HeroStage, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stage-layer stage-sky",
								"data-depth": "0.04",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stage-layer stage-name",
								"data-depth": "0.26",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
									as: "h1",
									className: "hero-name",
									by: "char",
									step: 55,
									delay: INTRO_MS + 150,
									segments: [{ text: "Janakiram" }]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stage-layer stage-core",
								"data-depth": "0.5",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroCore, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "stage-layer stage-glyphs",
								"data-depth": "0.72",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Glyphs, {})
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-inner hero-content",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-eyebrow",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "small-dot" }),
										" Chennai, India ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "eyebrow-divider" }),
										" Open to meaningful opportunities"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
									as: "p",
									className: "hero-tagline",
									delay: INTRO_MS + 700,
									step: 65,
									segments: [{ text: "Full-stack developer who makes complicated things " }, {
										text: "feel simple.",
										className: "gradient-text"
									}]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hero-subtitle",
									children: "I build complete web applications, from the screens people use to the services that power them. Friendly on the surface, dependable underneath."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										size: "lg",
										variant: "default",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#work",
											onClick: () => setLower(true),
											children: ["See what I’ve built ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactActions, {
										resumeOnly: true,
										compact: true
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#about",
							className: "scroll-link",
							onClick: () => setLower(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "scroll-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
							}), "Scroll to explore"]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "page-sheet",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AmbientBackground, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "stack-strip",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-inner stack-strip-inner",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The tools I reach for most" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								"Angular",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
								"TypeScript",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
								"Node.js",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
								"AWS",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
								"AI-assisted"
							] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: sentinel,
						className: "section-sentinel"
					}),
					lower && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "section-loading",
							"aria-label": "Loading portfolio"
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sections, {})
					})
				]
			})]
		})
	] });
}
//#endregion
export { Portfolio as component };
