import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { A as Braces, C as GitBranch, D as CircleDot, E as Cloud, F as Activity, M as ArrowUpRight, N as ArrowRight, O as ChevronDown, T as CodeXml, _ as Lightbulb, a as TrendingUp, b as Layers, c as Sparkles, d as Rocket, i as UserCheck, j as Bot, k as Check, l as ShieldCheck, n as Workflow, o as Terminal, p as MessageSquareText, r as Users, t as X, v as LifeBuoy, x as Languages } from "../_libs/lucide-react.mjs";
import { c as DialogDescription, d as Parallax, f as Reveal, h as useScatter, i as Counter, l as DialogHeader, m as Tilt, n as Button, o as Dialog, p as SlideText, r as ContactActions, s as DialogContent, u as DialogTitle } from "./ContactActions-c03PzpJJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Sections-DEO_7qa0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var projects = [
	{
		id: "async-pdf",
		title: "Resumable PDF Exports",
		company: "EBM-Papst",
		category: "Cloud · Background jobs",
		description: "Big product catalogues now turn into PDFs without timing out, and keep going even if the page is reloaded.",
		problem: "Long PDF downloads kept running into time limits, and each export was capped at 100 product rows.",
		approach: "I moved exporting out of a single web request and into background jobs that can pause, resume, and recover. A long export continues with the user’s fresh sign-in, which is never stored.",
		impact: "Each export can now cover up to 300 product rows, up from 100, with at most 3 exports running at once to keep things steady.",
		tech: [
			"Angular",
			"TypeScript",
			"AWS Lambda",
			"DynamoDB",
			"S3",
			"API Gateway",
			"AWS CDK"
		],
		highlights: [
			"Every export has a clear status: queued, processing, waiting, completed, failed, or cancelled.",
			"Asking for the same export twice reuses the PDF that was already made.",
			"Sign-in tokens are never saved in the database or in file storage.",
			"Exports recover in the background after a page reload or a new session.",
			"Old records and files are cleaned up automatically (DynamoDB TTL and S3 lifecycle rules)."
		],
		flow: [
			"Angular",
			"API Gateway",
			"DynamoDB",
			"Lambda",
			"S3",
			"Download"
		],
		featured: true
	},
	{
		id: "calculation",
		title: "Bulk Product Calculations",
		company: "EBM-Papst",
		category: "Cloud · High-volume workflows",
		description: "Many product calculations at once, without overloading the system.",
		problem: "Calculating one product per request created sudden bursts of traffic in a high-volume workflow.",
		approach: "I redesigned the workflow to group the work in two levels, across the Angular app and AWS Lambda, so the number of simultaneous calls stays under control.",
		impact: "If one calculation fails, the rest still complete. A full service outage (HTTP 503) is never shown as a misleading “no result”.",
		tech: [
			"Angular",
			"TypeScript",
			"AWS Lambda",
			"REST APIs"
		],
		highlights: [
			"Product batches feed controlled Lambda batches.",
			"Results come back in the right order, even when calculations run side by side.",
			"A single failure is contained; a full outage is handled explicitly."
		],
		flow: [
			"Product batch",
			"Lambda batches",
			"Calculations",
			"Ordered results"
		]
	},
	{
		id: "replacement",
		title: "Finding the Right Replacement Product",
		company: "EBM-Papst",
		category: "Enterprise application",
		description: "Helps marketing teams around the world find a suitable replacement from existing product data.",
		problem: "Global Marketing teams needed a dependable way to find suitable replacement products from existing product data.",
		approach: "I built an enterprise application that connects an Angular front end with AWS services and REST APIs.",
		impact: "An application used globally by Marketing to find suitable replacement products.",
		tech: [
			"Angular",
			"TypeScript",
			"AWS",
			"REST APIs"
		],
		highlights: ["A user-facing application supported by cloud services.", "Product discovery built on existing product data."]
	},
	{
		id: "assets",
		title: "Company Asset Tracking",
		company: "EBM-Papst",
		category: "Operational efficiency",
		description: "Moves employee asset tracking out of manual routines and into one online tool.",
		problem: "Tracking employee assets depended on manual work.",
		approach: "I moved employee asset tracking online using Angular, REST APIs, and AWS.",
		impact: "Manual operational work dropped by about 80%.",
		tech: [
			"Angular",
			"TypeScript",
			"REST APIs",
			"AWS"
		],
		highlights: ["Employee asset tracking, online.", "About 80% less manual operational work."]
	},
	{
		id: "banking",
		title: "Enterprise Banking Features",
		company: "Intellect Design Arena",
		category: "Banking",
		description: "Steady, dependable improvements to a web banking application used by Emirates National Bank.",
		problem: "An enterprise web banking application needed ongoing Angular feature development and enhancements.",
		approach: "I owned each Change Request from start to finish: understanding the requirement, building, testing, getting approval, and integrating it.",
		impact: "Delivered Angular features while working with teams across the project and helping troubleshoot technical issues.",
		tech: ["Angular", "TypeScript"],
		highlights: [
			"End-to-end ownership of Change Requests.",
			"Close collaboration with stakeholders in other teams.",
			"Hands-on help with technical troubleshooting."
		]
	},
	{
		id: "payments",
		title: "Payment Operations Dashboard",
		company: "Surfboard Payments",
		category: "Payments · API performance",
		description: "An internal dashboard that cut manual work in payment handling and KYC checks.",
		problem: "Internal payment operations relied on manual processing and inefficient data exchange.",
		approach: "I built and maintained an internal dashboard supporting payment workflows and KYC automation, and made the data exchange behind it leaner.",
		impact: "45% less manual processing time, 30% better data accuracy, 50% smaller API payloads, and 20% better API performance.",
		tech: [
			"Angular",
			"TypeScript",
			"REST APIs"
		],
		highlights: ["Support for payment workflows and KYC automation.", "Less manual processing and leaner API data exchange."]
	}
];
var impactMetrics = [
	{
		value: 80,
		suffix: "%",
		label: "Less manual work",
		source: "Company asset tracking"
	},
	{
		value: 45,
		suffix: "%",
		label: "Less manual processing",
		source: "Payment operations dashboard"
	},
	{
		value: 30,
		suffix: "%",
		label: "Better data accuracy",
		source: "Payment operations dashboard"
	},
	{
		value: 50,
		suffix: "%",
		label: "Smaller API payloads",
		source: "Payment operations dashboard"
	},
	{
		value: 20,
		suffix: "%",
		label: "Better API performance",
		source: "Payment operations dashboard"
	},
	{
		value: 300,
		// prefix: "100 → ",
		suffix: "",
		label: "Product rows per PDF export",
		source: "Resumable PDF exports"
	},
	{
		value: 3,
		suffix: "",
		label: "Exports running at once, at most",
		source: "A deliberate limit to keep things steady"
	}
];
var experience = [
	{
		role: "Software Engineer",
		company: "EBM-Papst India Pvt. Ltd.",
		location: "Chennai",
		detail: "Building enterprise applications and the cloud services behind them: a replacement-product finder, bulk product calculations, resumable PDF exports, and online asset tracking."
	},
	{
		role: "Software Consultant",
		company: "Intellect Design Arena Ltd.",
		location: "Chennai",
		detail: "Built and improved Angular features for the web banking application used by Emirates National Bank, and owned each Change Request from requirement to integration."
	},
	{
		role: "Frontend Developer",
		company: "Surfboard Payments Pvt. Ltd.",
		location: "Chennai",
		detail: "Built and maintained an internal dashboard for payment workflows and KYC automation, with less manual processing, better data accuracy, smaller API payloads, and faster API performance."
	},
	{
		role: "Process Associate",
		company: "Amazon Development Center",
		location: "Coimbatore",
		detail: "Worked in customer operations, a chapter that sat between my industrial engineering roots and software development."
	}
];
var skillGroups = [
	{
		name: "Frontend",
		summary: "The parts people see and click.",
		technologies: [
			"Angular",
			"React",
			"TypeScript",
			"JavaScript",
			"HTML5",
			"CSS3",
			"SCSS",
			"Tailwind CSS",
			"Figma"
		]
	},
	{
		name: "Cloud & Backend",
		summary: "The services that store, process, and deliver data.",
		technologies: [
			"Node.js",
			"Express.js",
			"Strapi",
			"AWS Lambda",
			"API Gateway",
			"DynamoDB",
			"S3",
			"EventBridge",
			"CloudWatch"
		]
	},
	{
		name: "Architecture",
		summary: "How the pieces are connected and deployed.",
		technologies: [
			"REST APIs",
			"AWS CDK",
			"CloudFormation"
		]
	},
	{
		name: "Testing",
		summary: "Checking that things keep working as they change.",
		technologies: ["Jest"]
	},
	{
		name: "Security",
		summary: "Sign-in and privacy consent.",
		technologies: ["Keycloak", "Cookiebot"]
	},
	{
		name: "Tools",
		summary: "Everyday collaboration, tracking, and analytics.",
		technologies: [
			"Git",
			"GitLab",
			"GitHub",
			"GitHub Copilot",
			"Agile/Scrum",
			"Google Tag Manager",
			"Google Analytics"
		]
	},
	{
		name: "AI-assisted development",
		summary: "Building faster with AI pair programmers and prompt-driven tools.",
		technologies: [
			"Vibe coding",
			"GitHub Copilot",
			"Prompt-driven development"
		]
	},
	{
		name: "Multilingual apps",
		summary: "Products that speak their users’ language, so one application can serve people across languages and regions.",
		technologies: ["Multilingual application development"]
	}
];
var principles = [
	{
		title: "Plan for growth.",
		text: "Build for the people who will use it next year, not only today.",
		icon: "scale"
	},
	{
		title: "Expect things to go wrong.",
		text: "Decide in advance what happens when something fails, so people get a clear answer instead of a surprise.",
		icon: "failure"
	},
	{
		title: "Check, don’t guess.",
		text: "Logs, metrics, and tests show what is really happening before anything gets changed.",
		icon: "measure"
	},
	{
		title: "Keep it simple for people.",
		text: "However complicated the system underneath, using it should feel easy.",
		icon: "simple"
	}
];
var education = {
	degree: "Bachelor’s degree, Mechanical Engineering",
	institution: "Coimbatore Institute of Engineering and Technology"
};
var languages = [
	"Tamil · Native",
	"English · Proficient",
	"Malayalam · Understood"
];
var aiSection = {
	title: "Building with AI, with a human in charge.",
	intro: "Vibe coding is part of how I work today. I describe what I want in plain language, let AI tools draft it, then shape, check, and own the result myself.",
	pillars: [
		{
			title: "From idea to working prototype",
			text: "Prompt-driven tools help me turn a rough idea into something people can click through quickly, so we learn what works sooner.",
			icon: "rocket"
		},
		{
			title: "AI as a pair programmer",
			text: "I use tools like GitHub Copilot day to day for drafting, explaining, and refactoring, then review every change before it ships.",
			icon: "pair"
		},
		{
			title: "Good prompts are good briefs",
			text: "Clear context, clear goals, small steps. Writing a good prompt is much like writing a good requirement.",
			icon: "prompt"
		},
		{
			title: "Judgement stays human",
			text: "AI is fast, not accountable. Design decisions, testing, and quality remain with me.",
			icon: "judgement"
		}
	],
	tools: [
		"Vibe coding",
		"GitHub Copilot",
		"Prompt-driven development"
	]
};
var profile = {
	name: "Janakiram",
	about: {
		src: "/images/profile-cutout-placeholder.svg",
		alt: "Portrait of Janakiram, a software engineer based in Chennai",
		width: 800,
		height: 1e3,
		objectPosition: "50% 0%"
	}
};
var contour = (cx, cy, radius, seed) => {
	return `M${Array.from({ length: 36 }, (_, i) => {
		const angle = i / 36 * Math.PI * 2;
		const wobble = 1 + .16 * Math.sin(angle * 3 + seed) + .1 * Math.sin(angle * 5 - seed * 1.7);
		return [cx + Math.cos(angle) * radius * wobble, cy + Math.sin(angle) * radius * wobble * .72];
	}).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
};
function ContourArt({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: `section-art ${className}`,
		viewBox: "0 0 800 600",
		"aria-hidden": "true",
		children: Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: contour(400, 300, 40 + i * 28, 1.3),
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.2"
		}, i))
	});
}
function DotGridArt({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: `section-art ${className}`,
		viewBox: "0 0 800 600",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
			id: "dot-tile",
			width: "28",
			height: "28",
			patternUnits: "userSpaceOnUse",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "2",
				cy: "2",
				r: "1.6",
				fill: "currentColor"
			})
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "800",
			height: "600",
			fill: "url(#dot-tile)"
		})]
	});
}
var codeRows = [
	[0, 220],
	[28, 340],
	[28, 170],
	[56, 300],
	[28, 260],
	[0, 120],
	[0, 280],
	[28, 210],
	[56, 150],
	[28, 330],
	[0, 180],
	[28, 240],
	[56, 310],
	[28, 140],
	[0, 260]
];
function CodeLinesArt({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: `section-art ${className}`,
		viewBox: "0 0 640 480",
		"aria-hidden": "true",
		children: codeRows.map(([indent, width], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: indent,
			y: i * 30,
			width,
			height: "9",
			rx: "4.5",
			fill: "currentColor",
			opacity: i % 3 === 0 ? 1 : .7
		}), i % 2 === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			x: indent + width + 14,
			y: i * 30,
			width: 60 + i * 37 % 90,
			height: "9",
			rx: "4.5",
			fill: "var(--violet)"
		})] }, i))
	});
}
function HorizonArt({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: `section-art ${className}`,
		viewBox: "0 0 1440 320",
		preserveAspectRatio: "xMidYMax slice",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 220 L140 170 L300 215 L480 150 L660 210 L840 160 L1020 215 L1200 170 L1440 205",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 270 L180 235 L360 265 L560 220 L760 262 L960 228 L1160 266 L1440 236",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.2",
				opacity: "0.6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M0 305 L220 285 L480 300 L760 280 L1040 303 L1440 285",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1",
				opacity: "0.4"
			})
		]
	});
}
var HeroScene = (0, import_react.lazy)(() => import("./HeroScene-BzrOEG3T.mjs"));
function hasWebGL() {
	try {
		const canvas = document.createElement("canvas");
		return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
	} catch {
		return false;
	}
}
var SceneBoundary = class extends import_react.Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	componentDidCatch() {
		this.props.onError();
	}
	render() {
		return this.state.failed ? null : this.props.children;
	}
};
function WorkspaceIllustration() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "ws-illustration",
		viewBox: "0 0 600 600",
		role: "img",
		"aria-label": "Illustration of a code editor connected to a browser, a database, a cloud service and a software component",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
				id: "ws-glow",
				cx: "50%",
				cy: "50%",
				r: "50%",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "0",
					className: "ws-stop-a"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					className: "ws-stop-b"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "300",
				cy: "300",
				r: "270",
				fill: "url(#ws-glow)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				className: "ws-links",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M300 300 110 150M300 300 465 152M300 300 110 440M300 300 470 440" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				className: "ws-float-a",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
					transform: "translate(110 150)",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							r: "26",
							className: "ws-alt"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "30",
							cy: "8",
							r: "20",
							className: "ws-alt"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "-28",
							cy: "10",
							r: "18",
							className: "ws-alt"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "8",
							cy: "-20",
							r: "20",
							className: "ws-alt"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "ws-float-b",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "390",
						y: "96",
						width: "150",
						height: "108",
						rx: "14",
						className: "ws-body ws-outline"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "390",
						y: "96",
						width: "150",
						height: "24",
						rx: "14",
						className: "ws-bezel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "404",
						cy: "108",
						r: "3.5",
						className: "ws-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "416",
						cy: "108",
						r: "3.5",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "428",
						cy: "108",
						r: "3.5",
						className: "ws-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "402",
						y: "130",
						width: "126",
						height: "32",
						rx: "7",
						className: "ws-accent",
						opacity: "0.8"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "402",
						y: "170",
						width: "60",
						height: "22",
						rx: "6",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "468",
						y: "170",
						width: "60",
						height: "22",
						rx: "6",
						className: "ws-alt"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				className: "ws-float-c",
				children: [
					0,
					1,
					2
				].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "70",
					y: 414 + i * 26,
					width: "80",
					height: "22",
					rx: "11",
					className: "ws-body ws-outline"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "82",
					y: 422 + i * 26,
					width: "24",
					height: "6",
					rx: "3",
					className: i === 1 ? "ws-violet" : "ws-alt"
				})] }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "ws-float-d",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "470,398 502,414 470,430 438,414",
						className: "ws-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "438,414 470,430 470,466 438,450",
						className: "ws-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
						points: "470,430 502,414 502,450 470,466",
						className: "ws-alt"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "ws-float-e",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "162",
						y: "214",
						width: "300",
						height: "200",
						rx: "18",
						className: "ws-shadow"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "150",
						y: "200",
						width: "300",
						height: "200",
						rx: "18",
						className: "ws-body ws-outline"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "174",
						cy: "220",
						r: "5",
						className: "ws-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "192",
						cy: "220",
						r: "5",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "210",
						cy: "220",
						r: "5",
						className: "ws-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "162",
						y: "236",
						width: "276",
						height: "152",
						rx: "10",
						className: "ws-screen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "178",
						y: "254",
						width: "70",
						height: "8",
						rx: "4",
						className: "ws-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "256",
						y: "254",
						width: "48",
						height: "8",
						rx: "4",
						className: "ws-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "196",
						y: "274",
						width: "112",
						height: "8",
						rx: "4",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "196",
						y: "294",
						width: "80",
						height: "8",
						rx: "4",
						className: "ws-accent"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "284",
						y: "294",
						width: "60",
						height: "8",
						rx: "4",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "214",
						y: "314",
						width: "130",
						height: "8",
						rx: "4",
						className: "ws-violet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "196",
						y: "334",
						width: "92",
						height: "8",
						rx: "4",
						className: "ws-alt"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
						x: "178",
						y: "354",
						width: "50",
						height: "8",
						rx: "4",
						className: "ws-accent"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "ws-float-c",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M300 96 l7 21 21 7 -21 7 -7 21 -7 -21 -21 -7 21 -7z",
					className: "ws-violet"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M352 150 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4z",
					className: "ws-alt"
				})]
			})
		]
	});
}
function WorkspaceVisual() {
	const host = (0, import_react.useRef)(null);
	const [wants3d, setWants3d] = (0, import_react.useState)(false);
	const [near, setNear] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [inView, setInView] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
		const decide = () => setWants3d(query.matches && hasWebGL());
		const idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(decide, { timeout: 1500 }) : window.setTimeout(decide, 400);
		query.addEventListener("change", decide);
		return () => {
			query.removeEventListener("change", decide);
			if (typeof window.cancelIdleCallback === "function" && typeof window.requestIdleCallback === "function") window.cancelIdleCallback(idle);
			else window.clearTimeout(idle);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		if (!el) return;
		const preload = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) {
				setNear(true);
				preload.disconnect();
			}
		}, { rootMargin: "700px 0px" });
		const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)));
		preload.observe(el);
		observer.observe(el);
		return () => {
			preload.disconnect();
			observer.disconnect();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: host,
		className: "workspace-visual",
		"data-ready": ready && !failed,
		"data-paused": !inView,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspaceIllustration, {}), wants3d && near && !failed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SceneBoundary, {
			onError: () => setFailed(true),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroScene, {
					active: inView,
					onReady: () => setReady(true),
					onError: () => setFailed(true)
				})
			})
		})]
	});
}
function Label({ number, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-label",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })]
	});
}
function Flow({ steps, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `architecture-flow ${compact ? "flow-compact" : ""}`,
		children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flow-item",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flow-box",
				children: [i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, {}) : i === steps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: step })]
			}), i < steps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "flow-arrow" })]
		}, step))
	});
}
var conceptCaptions = {
	replacement: "Product data → the right replacement",
	assets: "Manual tracking → one online tool",
	banking: "Requirement → reliable feature",
	payments: "Manual steps → automated workflow"
};
function ProjectVisual({ project }) {
	if (project.id === "async-pdf") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "project-visual export-visual",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDot, {}), " PDF export"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "live-dot",
					children: "Job completed"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
				steps: [
					"Request",
					"Queue",
					"Process",
					"Deliver"
				],
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "job-preview",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "file-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Product export.pdf" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Resumable, recoverable, ready" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "text-primary" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "small-dot" }), " Runs in the background"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Angular × AWS" })]
			})
		]
	});
	if (project.id === "calculation") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "project-visual batch-visual",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "Many at once, kept in order"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "batch-lines",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "batch-source",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Product",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"batch"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "connector-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "batch-nodes",
						children: [
							0,
							1,
							2
						].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Lambda" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
						] }, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "connector-line" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "batch-source",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Ordered",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"results"
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "One failure doesn’t stop the rest" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {})]
			})
		]
	});
	const Icon = {
		replacement: Workflow,
		assets: Layers,
		banking: ShieldCheck,
		payments: Activity
	}[project.id] || CodeXml;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `project-visual concept-visual concept-${project.id}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "concept-grid" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "concept-parallax",
				speed: .05,
				max: 18,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "concept-symbol",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { strokeWidth: 1.25 })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "concept-caption",
				children: conceptCaptions[project.id]
			})
		]
	});
}
var chips = [
	{
		angle: -145,
		speed: .1,
		max: 34,
		size: "sm",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {})
	},
	{
		angle: -98,
		speed: -.08,
		max: 30,
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, {})
	},
	{
		angle: -48,
		speed: .12,
		max: 36,
		size: "sm",
		text: "</>"
	},
	{
		angle: 2,
		speed: -.1,
		max: 30,
		size: "lg",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {})
	},
	{
		angle: 52,
		speed: .08,
		max: 28,
		size: "sm",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
	},
	{
		angle: 122,
		speed: -.07,
		max: 26,
		size: "sm",
		text: "{ }"
	},
	{
		angle: 172,
		speed: .11,
		max: 34,
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {})
	}
];
function Portrait() {
	const photo = profile.about;
	const root = (0, import_react.useRef)(null);
	useScatter(root);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "portrait",
		ref: root,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "portrait-glow",
				"aria-hidden": "true"
			}),
			chips.map(({ angle, speed, max, size, text, icon }) => {
				const rad = angle * Math.PI / 180;
				const cos = Math.cos(rad);
				const sin = Math.sin(rad);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "orbit-item",
					style: {
						left: `${(50 + cos * 56).toFixed(1)}%`,
						top: `${(50 + sin * 52).toFixed(1)}%`
					},
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
						speed,
						max,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "scatter",
							style: {
								"--dx": `${Math.round(cos * 520)}px`,
								"--dy": `${Math.round(sin * 520)}px`,
								"--rot": `${angle > 0 ? 30 : -30}deg`
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `deco-chip ${size === "lg" ? "deco-chip-lg" : ""} ${size === "sm" ? "deco-chip-sm" : ""} ${text ? "deco-chip-text" : ""}`,
								children: text ?? icon
							})
						})
					})
				}, angle);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "portrait-figure",
				speed: .03,
				max: 22,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: photo.src,
					alt: photo.alt,
					width: photo.width,
					height: photo.height,
					loading: "lazy",
					decoding: "async",
					style: { objectPosition: photo.objectPosition }
				})
			})
		]
	});
}
var pillarIcons = {
	rocket: Rocket,
	pair: Users,
	prompt: MessageSquareText,
	judgement: UserCheck
};
function Sections() {
	const [skill, setSkill] = (0, import_react.useState)(0);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const principleIcons = [
		TrendingUp,
		LifeBuoy,
		Activity,
		Sparkles
	];
	const skillIcons = [
		CodeXml,
		Cloud,
		GitBranch,
		Check,
		ShieldCheck,
		Braces,
		Bot,
		Languages
	];
	const activeGroup = skillGroups[skill];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section about-section",
			id: "about",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-inner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						className: "about-portrait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portrait, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: .1,
						className: "about-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								number: "01",
								children: "ABOUT ME"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
								as: "h2",
								when: "view",
								segments: [{ text: "I came to software\nthe long way round." }]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "editorial-copy",
								children: ["I started in mechanical engineering and worked in customer operations before moving into software. That path taught me to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "care about how things behave when people depend on them." })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "body-copy",
								children: "I also build multilingual applications, so one product can serve people in different languages."
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section section-alt has-art work-section",
			id: "work",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "art-slot art-work",
				speed: .06,
				max: 80,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContourArt, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					number: "02",
					children: "SELECTED WORK"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
						as: "h2",
						when: "view",
						segments: [{ text: "Software people rely on,\n" }, {
							text: "in the real world.",
							className: "text-muted-foreground"
						}]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-intro",
						children: "Each story starts with the problem people had, then shows what I built and what changed."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "projects-grid",
					children: projects.map((project, i) => {
						const closesOddRow = i === projects.length - 1 && (projects.length - 1) % 2 === 1;
						const wide = project.featured || closesOddRow;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							className: wide ? "featured-project" : "",
							delay: i % 2 * .08,
							rise: 40,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tilt, {
								className: `project-card ${wide ? "featured" : ""} ${closesOddRow ? "wide-start" : ""}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									className: "project-open",
									"aria-label": `Read the story: ${project.title}`,
									onClick: () => setSelected(project),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectVisual, { project }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "project-info",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "project-meta",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.company }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.featured ? "Featured story" : project.category })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [project.title, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.description }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "project-tags",
												children: project.tech.slice(0, 4).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t }, t))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "case-link",
												children: ["Read the story ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
											})
										]
									})]
								})
							})
						}, project.id);
					})
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section has-art impact-section",
			id: "impact",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "art-slot art-impact",
				speed: .05,
				max: 60,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DotGridArt, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					number: "03",
					children: "RESULTS"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
						as: "h2",
						when: "view",
						segments: [{ text: "Not just shipped.\n" }, {
							text: "Made a difference.",
							className: "text-muted-foreground"
						}]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-intro",
						children: "Figures from the projects above."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "impact-grid",
					children: impactMetrics.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i % 4 * .05,
						className: i < 4 ? "impact-wide" : "impact-third",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "impact-item",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Counter, {
									value: m.value,
									prefix: m.prefix,
									suffix: m.suffix
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: m.label }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.source })
							]
						})
					}, m.label))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section section-alt principles-section",
			id: "principles",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					number: "04",
					children: "HOW I WORK"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
						as: "h2",
						when: "view",
						segments: [{ text: "Good software starts\n" }, { text: "with better questions." }]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-intro",
						children: "Four habits I come back to whenever a problem gets complicated."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "principles-grid",
					children: principles.map((p, i) => {
						const Icon = principleIcons[i];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .06,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "principle-card",
								children: [
									Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "principle-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: p.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: p.text })
								]
							})
						}, p.title);
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section technology-section",
			id: "skills",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					number: "05",
					children: "THE TOOLKIT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
						as: "h2",
						when: "view",
						segments: [{ text: "Tools, grouped by\n" }, {
							text: "what they help me do.",
							className: "text-muted-foreground"
						}]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-intro",
						children: "Pick a group to see what it covers and the tools I use for it."
					})]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "technology-system",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "skill-network",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "skill-core",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								"Software",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"engineering"
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "skill-branches",
							children: skillGroups.map((group, i) => {
								const Icon = skillIcons[i];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									className: `skill-node ${skill === i ? "is-active" : ""}`,
									"aria-pressed": skill === i,
									onMouseEnter: () => setSkill(i),
									onFocus: () => setSkill(i),
									onClick: () => setSkill(i),
									children: [
										Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: group.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
									]
								}, group.name);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "skill-detail",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: activeGroup?.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "skill-summary",
								children: activeGroup?.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "technology-list",
								children: activeGroup?.technologies.map((tech) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tech }, tech))
							})
						]
					})]
				}) })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section has-art ai-section",
			id: "ai",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "art-slot art-ai",
				speed: .07,
				max: 70,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeLinesArt, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ai-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "ai-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								number: "06",
								children: "AI-ASSISTED DEVELOPMENT"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
								as: "h2",
								when: "view",
								segments: [{ text: aiSection.title }]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "editorial-copy",
								children: aiSection.intro
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "ai-tools",
								children: aiSection.tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
									" ",
									tool
								] }, tool))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .1,
						className: "ai-visual",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkspaceVisual, {})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ai-pillars",
					children: aiSection.pillars.map((pillar, i) => {
						const Icon = pillarIcons[pillar.icon] ?? Rocket;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .06,
							rise: 32,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tilt, {
								className: "ai-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "principle-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: pillar.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: pillar.text })
								]
							})
						}, pillar.title);
					})
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section experience-section",
			id: "experience",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						number: "07",
						children: "EXPERIENCE"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
							as: "h2",
							when: "view",
							segments: [{ text: "Every chapter\n" }, {
								text: "added a new perspective.",
								className: "text-muted-foreground"
							}]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-intro",
							children: "Open a role to read what I worked on."
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "experience-list",
						children: experience.map((role, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "experience-row",
							open: i === 0,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "experience-title",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: role.role }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: role.company })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "experience-location",
									children: role.location
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "experience-detail",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: role.detail })
							})]
						}) }, role.company))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "education-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Where it began"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: education.degree }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: education.institution })
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "languages",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Languages"
							}), languages.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l }, l))]
						})]
					}) })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "statement-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
					className: "statement-glow",
					speed: .06,
					max: 60
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "statement-mark",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
						as: "h2",
						when: "view",
						segments: [{ text: "I don’t just build features.\n" }, {
							text: "I build software people can rely on.",
							className: "statement-accent"
						}]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Curiosity brought me here, and learning keeps me going. There’s always a better question to ask, and something worth building." })
				] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "section has-art contact-section",
			id: "contact",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parallax, {
				className: "art-slot art-contact",
				speed: .05,
				max: 50,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HorizonArt, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "section-inner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						number: "08",
						children: "SAY HELLO"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "contact-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlideText, {
							as: "h2",
							when: "view",
							segments: [{ text: "Have a problem worth solving?\n" }, {
								text: "Let’s talk.",
								className: "text-muted-foreground"
							}]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "contact-copy",
						children: "Whether you’re hiring, planning a project, or just curious about my work, I’d love to hear from you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactActions, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "contact-bottom",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Based in Chennai, India" })
					})
				] })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
			className: "footer",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#home",
						className: "wordmark",
						children: ["JANAKIRAM", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Footer navigation",
						children: [
							["Home", "home"],
							["About", "about"],
							["Work", "work"],
							["Toolkit", "skills"],
							["AI", "ai"],
							["Experience", "experience"],
							["Contact", "contact"]
						].map(([label, id]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `#${id}`,
							children: label
						}, id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-bottom",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Software engineer · Chennai, India" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getUTCFullYear(),
							" Janakiram"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#home",
							children: ["Back to top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: Boolean(selected),
			onOpenChange: (open) => {
				if (!open) setSelected(null);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				className: "case-dialog",
				children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "eyebrow",
						children: [
							selected.company,
							" · ",
							selected.category
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: selected.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: selected.description })
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "case-body",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "case-columns",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "The challenge"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.problem })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "What I did"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.approach })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "case-impact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "What changed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selected.impact })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "Under the hood"
							}),
							selected.flow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "case-architecture",
								children: [
									selected.id === "calculation" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "before-flow",
										children: "Before: one request, one calculation, repeated again and again. After: two levels of batching."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { steps: selected.flow }),
									selected.id === "async-pdf" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flow-footnote",
										children: "The finished PDF is delivered from S3 through a pre-signed download link."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "case-highlights",
								children: selected.highlights.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: h })] }, h))
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "Built with"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "project-tags",
							children: selected.tech.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t }, t))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							onClick: () => setSelected(null),
							children: ["Back to selected work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})]
						})
					]
				})] })
			})
		})
	] });
}
//#endregion
export { Sections as default };
