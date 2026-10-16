import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as BufferGeometry, c as LineDashedMaterial, i as BoxGeometry, l as MathUtils, n as useFrame, o as EdgesGeometry, s as Line, t as Canvas, u as Vector3 } from "../_libs/@react-three/fiber+[...].mjs";
import { t as RoundedBoxGeometry } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HeroScene-BzrOEG3T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WINDOW_SIZE = [
	3.4,
	2.3,
	.16
];
var BROWSER_SIZE = [
	1.6,
	1.15,
	.1
];
function readPalette() {
	const css = getComputedStyle(document.documentElement);
	const get = (name) => css.getPropertyValue(name).trim();
	return {
		body: get("--scene-body"),
		bezel: get("--scene-bezel"),
		screen: get("--scene-screen"),
		accent: get("--scene-accent"),
		accentAlt: get("--scene-accent-alt"),
		violet: get("--scene-violet"),
		line: get("--scene-line")
	};
}
function usePalette() {
	const [palette, setPalette] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setPalette(readPalette());
		const observer = new MutationObserver(() => setPalette(readPalette()));
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"]
		});
		return () => observer.disconnect();
	}, []);
	return palette;
}
function Floating({ position, speed = 1, phase = 0, amplitude = .08, children }) {
	const ref = (0, import_react.useRef)(null);
	useFrame(({ clock }) => {
		if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed + phase) * amplitude;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
		ref,
		position,
		children
	});
}
function SoftBox({ size, radius, children }) {
	const geometry = (0, import_react.useMemo)(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, radius), [size, radius]);
	(0, import_react.useEffect)(() => () => geometry.dispose(), [geometry]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
		geometry,
		children
	});
}
function DashedLink({ to, color }) {
	const line = (0, import_react.useMemo)(() => {
		const geometry = new BufferGeometry().setFromPoints([new Vector3(0, 0, 0), new Vector3(...to)]);
		const object = new Line(geometry, new LineDashedMaterial({
			color,
			dashSize: .1,
			gapSize: .1,
			transparent: true,
			opacity: .55
		}));
		object.computeLineDistances();
		return object;
	}, [to, color]);
	(0, import_react.useEffect)(() => () => {
		line.geometry.dispose();
		line.material.dispose();
	}, [line]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("primitive", { object: line });
}
var codeRows = [
	[
		0,
		.9,
		"accent"
	],
	[
		.25,
		1.35,
		"accentAlt"
	],
	[
		.25,
		.8,
		"violet"
	],
	[
		.5,
		1.5,
		"accent"
	],
	[
		.25,
		1.05,
		"accentAlt"
	],
	[
		0,
		.7,
		"violet"
	]
];
function CodeWindow({ p }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoftBox, {
			size: WINDOW_SIZE,
			radius: .12,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: p.body,
				roughness: .45,
				metalness: .15
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				-.1,
				.085
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [3.14, 1.9] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: p.screen,
				toneMapped: false
			})]
		}),
		[
			p.violet,
			p.accentAlt,
			p.accent
		].map((color, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-1.4 + i * .16,
				.93,
				.09
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.046, 16] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color,
				toneMapped: false
			})]
		}, color + i)),
		codeRows.map(([indent, width, color], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				-1.38 + indent + width / 2,
				.52 - i * .26,
				.095
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [width, .085] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: p[color],
				toneMapped: false
			})]
		}, i))
	] });
}
function BrowserCard({ p }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		rotation: [
			0,
			-.3,
			.04
		],
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SoftBox, {
				size: BROWSER_SIZE,
				radius: .09,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: p.body,
					roughness: .45,
					metalness: .1
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.4,
					.056
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [1.46, .2] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: p.bezel,
					toneMapped: false
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.06,
					.056
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [1.36, .46] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: p.accent,
					toneMapped: false
				})]
			}),
			[-.35, .35].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					-.34,
					.056
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [.64, .26] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: p.accentAlt,
					toneMapped: false
				})]
			}, x))
		]
	});
}
function Database({ p }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: [
		0,
		1,
		2
	].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		position: [
			0,
			i * .3,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
			.46,
			.46,
			.22,
			32
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: p.body,
			roughness: .45,
			metalness: .15
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: [
				0,
				.112,
				0
			],
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
				.462,
				.462,
				.03,
				32
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color: i === 1 ? p.violet : p.accentAlt,
				toneMapped: false
			})]
		})]
	}, i)) });
}
function Cloud({ p }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", { children: [
		[[
			0,
			0,
			0
		], .34],
		[[
			.38,
			-.08,
			0
		], .27],
		[[
			-.38,
			-.09,
			0
		], .25],
		[[
			.04,
			.22,
			0
		], .26]
	].map(([position, radius], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		position,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			radius,
			24,
			16
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: p.accentAlt,
			roughness: .5,
			metalness: .05
		})]
	}, i)) });
}
function Component$1({ p }) {
	const ref = (0, import_react.useRef)(null);
	const edges = (0, import_react.useMemo)(() => new EdgesGeometry(new BoxGeometry(.8, .8, .8)), []);
	useFrame((_, delta) => {
		if (ref.current) ref.current.rotation.y += Math.min(delta, .05) * .5;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref,
		rotation: [
			.4,
			.5,
			0
		],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
			.62,
			.62,
			.62
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
			color: p.violet,
			roughness: .4,
			metalness: .2,
			transparent: true,
			opacity: .9
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("lineSegments", {
			geometry: edges,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("lineBasicMaterial", {
				color: p.line,
				transparent: true,
				opacity: .8
			})
		})]
	});
}
function Packet({ from, to, speed, offset, color }) {
	const ref = (0, import_react.useRef)(null);
	useFrame(({ clock }) => {
		if (!ref.current) return;
		const t = (clock.elapsedTime * speed + offset) % 1;
		ref.current.position.set(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			.06,
			12,
			12
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color,
			toneMapped: false
		})]
	});
}
var anchors = {
	cloud: [
		-2.1,
		1.35,
		.3
	],
	browser: [
		2,
		1.1,
		.6
	],
	database: [
		-2,
		-1.55,
		.4
	],
	component: [
		2.05,
		-1.35,
		.5
	]
};
function Workspace({ palette }) {
	const group = (0, import_react.useRef)(null);
	useFrame(({ pointer, clock }, rawDelta) => {
		if (!group.current) return;
		const delta = Math.min(rawDelta, .05);
		const sway = Math.sin(clock.elapsedTime * .35) * .16;
		group.current.rotation.y = MathUtils.damp(group.current.rotation.y, sway + pointer.x * .28, 3, delta);
		group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -.06 - pointer.y * .16, 3, delta);
	});
	const center = [
		0,
		0,
		0
	];
	const links = [
		[anchors.cloud, palette.accentAlt],
		[anchors.browser, palette.accent],
		[anchors.database, palette.violet],
		[anchors.component, palette.accent]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		scale: .88,
		children: [
			links.map(([to, color], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashedLink, {
				to,
				color: palette.line
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Packet, {
				from: center,
				to,
				speed: .16 + i * .03,
				offset: i * .27,
				color
			})] }, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floating, {
				position: [
					0,
					0,
					0
				],
				speed: .8,
				amplitude: .07,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeWindow, { p: palette })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floating, {
				position: anchors.browser,
				speed: 1.1,
				phase: 1.2,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserCard, { p: palette })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floating, {
				position: anchors.cloud,
				speed: .9,
				phase: 2.4,
				amplitude: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { p: palette })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floating, {
				position: anchors.database,
				speed: 1,
				phase: 3.6,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { p: palette })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Floating, {
				position: anchors.component,
				speed: 1.2,
				phase: 4.8,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Component$1, { p: palette })
			})
		]
	});
}
function HeroScene({ active, onReady, onError }) {
	const palette = usePalette();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "scene-canvas",
		"aria-hidden": "true",
		children: palette && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
			dpr: [1, 1.75],
			frameloop: active ? "always" : "demand",
			camera: {
				position: [
					0,
					0,
					8
				],
				fov: 36
			},
			gl: {
				alpha: true,
				antialias: true,
				powerPreference: "low-power"
			},
			onCreated: ({ gl }) => {
				gl.domElement.addEventListener("webglcontextlost", (event) => {
					event.preventDefault();
					onError();
				});
				onReady();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: 1.1 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
					position: [
						3,
						4,
						5
					],
					intensity: 2.2
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
					position: [
						-4,
						-2,
						3
					],
					intensity: 12,
					color: palette.accentAlt
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workspace, { palette })
			]
		})
	});
}
//#endregion
export { HeroScene as default };
