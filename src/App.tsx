import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
	Activity,
	AlertTriangle,
	ArrowRight,
	ArrowUpRight,
	BookOpen,
	Boxes,
	Brain,
	Building2,
	CheckCircle2,
	Code2,
	Coins,
	Database,
	Download,
	FileCheck,
	FlaskConical,
	Gauge,
	GitBranch,
	Globe,
	History,
	Languages,
	Layers,
	LineChart,
	Lock,
	Monitor,
	Microscope,
	Package,
	Play,
	Rocket,
	Scale,
	ShieldCheck,
	Sliders,
	Sparkles,
	Terminal,
	Wrench,
	Workflow,
} from "lucide-react";

function GithubMark({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
			<path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
		</svg>
	);
}

const GITHUB_URL = "https://github.com/tonywxx/adaq";
const GITHUB_RELEASES_URL = "https://github.com/tonywxx/adaq/releases";
const DOCS_URL = "https://github.com/tonywxx/adaq#documentation";

/* ------------------------------------------------------------------ */
/* Content model                                                      */
/* ------------------------------------------------------------------ */

type Feature = {
	icon: LucideIcon;
	title: string;
	body: string;
};

type Market = {
	icon: LucideIcon;
	name: string;
	via: string;
	body: string;
};

type Milestone = {
	id: string;
	title: string;
	body: string;
};

type Metric = {
	name: string;
	id: string;
	body: string;
};

type LoopStep = {
	title: string;
	body: string;
};

const FEATURES: Feature[] = [
	{
		icon: Database,
		title: "Local-first research, backtesting & simulation",
		body: "Reproducible, local market-data research and deterministic Spot simulation. AdaQ V1 runs a local-first research loop and never places real orders — live trading is a separate, future, supervised milestone.",
	},
	{
		icon: History,
		title: "Immutable, auditable runs",
		body: "Every Backtest Run immutably binds a Market Data Snapshot, Component Lock, parameters, Indicator Plan, Execution Profile, engine version, and seed. Results persist with provenance, fills, equity, fees, and charts.",
	},
	{
		icon: Boxes,
		title: "Sandboxed WebAssembly components",
		body: "Deterministic WASM Factor and Strategy Components run under versioned Component ABIs (adaq:factor@2.0.0, adaq:strategy@1.0.0). Host-resolved Feature Batches in, identity-preserving named outputs out.",
	},
	{
		icon: Package,
		title: "Verifiable .adaq packages",
		body: "Immutable, content-addressed Component Packages with authoritative Component Meta. Packages, runs, and snapshots are content-addressed so provenance is exact and reproducible.",
	},
	{
		icon: Sliders,
		title: "TA-Lib engine & Feature Slots",
		body: "The host pins official C TA-Lib v0.7.1 and exposes adaq-indicator-catalog@1.0.0 with 160 indicators and 179 outputs. Canonical Indicator Plans are frozen with planHash.",
	},
	{
		icon: Brain,
		title: "Model research & Forecast Signals (M8)",
		body: "Native Model Components and externally generated .adaq-signals evidence produce immutable Forecast Signal Datasets and Forecast Evaluation Reports that drive Signal-driven or Hybrid Strategy Runs.",
	},
	{
		icon: Globe,
		title: "Multi-market data foundation (M9)",
		body: "OKX Spot, China A-shares, and U.S. equities preserve Source, Canonical, Quality, Point-in-Time Universe, calendar, capability, and immutable Snapshot evidence — all under one user-scoped Watchlist.",
	},
	{
		icon: FlaskConical,
		title: "Research validation",
		body: "Immutable Validation Protocols and Reports support chronological holdout, walk-forward, and cross-market studies with traceable evidence and JSON / Markdown exports.",
	},
	{
		icon: Monitor,
		title: "Bilingual desktop GUI (Tauri 2 + React 19)",
		body: "Operations Dashboard, Markets, Components, Models, Backtest, Validation, and Feature workspaces. English (US) and Simplified Chinese via i18next, with light/dark themes and accessible controls.",
	},
	{
		icon: Scale,
		title: "Exact, trustworthy values",
		body: "Financial values use exact Decimal representation across domain and IPC boundaries; canonical identities, availability, provider capability, and provenance stay inspectable everywhere.",
	},
];

const MARKETS: Market[] = [
	{
		icon: Coins,
		name: "OKX Spot",
		via: "Digital crypto assets",
		body: "Crypto spot instruments with continuous trading. AdaQ preserves source, canonical, quality, and immutable Snapshot evidence and binds every query to a Provider Capability Snapshot.",
	},
	{
		icon: Building2,
		name: "China A-shares",
		via: "via akshare-rs",
		body: "Session-based equities with venue calendars, auctions, and corporate-action-aware price basis. V1 simulates an Ordinary Securities Account only — no margin, short sale, or financing.",
	},
	{
		icon: Globe,
		name: "U.S. equities",
		via: "via Alpaca Basic",
		body: "Session-based equities priced in a single Price Currency, with explicit Trading Calendar Snapshots and scheduled closures kept distinct from Bar Gaps.",
	},
];

const LOOP: LoopStep[] = [
	{
		title: "Inspect multi-market evidence",
		body: "Read trustworthy Source / Canonical / Quality / Snapshot evidence for OKX Spot, China A-shares, and U.S. equities.",
	},
	{
		title: "Develop or import a Component",
		body: "Build a Rust WASM Factor or Strategy Component, or import a verified .adaq package into the Component Library.",
	},
	{
		title: "Freeze data & Feature Plans",
		body: "Prepare exact Market Data Snapshots and immutable Feature Plans with frozen Feature Slots and Warmup.",
	},
	{
		title: "Generate or import Signals",
		body: "Produce or import immutable Forecast Signal evidence as a Forecast Signal Dataset.",
	},
	{
		title: "Evaluate predictions",
		body: "Score forecast quality with Forecast Evaluation Reports — IC, ROC AUC, Brier, calibration, and more.",
	},
	{
		title: "Run a sandboxed Backtest",
		body: "Execute a Dataset-first Strategy Backtest under an immutable Run with exact provenance and metrics.",
	},
	{
		title: "Inspect provenance & results",
		body: "Drill into equity, decisions, execution, and replay-grade provenance for every Run.",
	},
	{
		title: "Produce validation evidence",
		body: "Freeze Validation Protocols for holdout, walk-forward, or cross-market studies and export Reports.",
	},
];

const MILESTONES: Milestone[] = [
	{
		id: "M1",
		title: "Component ABI",
		body: "Versioned WebAssembly Component ABI for adaq:factor@2.0.0 and adaq:strategy@1.0.0. Factor Components transform Feature Batches into identity-preserving scalar outputs; Strategy Components emit complete Target Exposure decisions.",
	},
	{
		id: "M2",
		title: "Run Engine",
		body: "Deterministic in-memory Run Engine that validates Closed Bars, enforces sandbox limits, binds Feature Slots, records Warmup or missing-input pauses, and fails closed on invalid data or targets.",
	},
	{
		id: "M3",
		title: "Crypto Spot Backtest",
		body: "Reproducible crypto Spot Backtest. A Run immutably binds Snapshot, Component Lock, parameters, Indicator Plan, Execution Profile, engine version, and seed.",
	},
	{
		id: "M4",
		title: "Component Developer Kit",
		body: "The Rust SDK, adaq-component CLI, templates, conformance checks, and .adaq packaging flow support new, build, and verify for Factor and Strategy Components.",
	},
	{
		id: "M5",
		title: "TA-Lib & Feature Slots",
		body: "Host pins official C TA-Lib v0.7.1, exposes adaq-indicator-catalog@1.0.0 (160 indicators, 179 outputs), freezes canonical Indicator Plans with planHash, and enforces typed Plan/Run errors.",
	},
	{
		id: "M6",
		title: "Executable Components & Validation",
		body: "Bilingual executable Factor and Strategy examples teach the SDK/CLI workflow; replay-grade provenance and immutable Validation Protocols support holdout, walk-forward, and cross-market research.",
	},
	{
		id: "M7",
		title: "Research Workspace",
		body: "Components, Backtest, and Validation provide guided, auditable desktop workflows over immutable local evidence, with bilingual manual acceptance guides.",
	},
	{
		id: "M8",
		title: "Model research & Datasets",
		body: "Native Model Components and external .adaq-signals evidence produce immutable Forecast Signal Datasets, Forecast Evaluation Reports, and compatible Signal-driven or Hybrid Strategy Runs.",
	},
	{
		id: "M9",
		title: "Multi-market foundation",
		body: "OKX Spot, China A-shares (akshare-rs), and U.S. equities (Alpaca Basic) deliver inspectable evidence, secure non-ordering connections, bilingual Markets routes, and one Watchlist.",
	},
	{
		id: "M10",
		title: "Feature Engineering",
		body: "Causal Feature Definitions and Feature Plan 2.0 form immutable revision chains; Fitting Protocols publish Transformation Artifacts; materialization publishes immutable Parquet Feature Datasets via the /features workspace.",
	},
];

const ROADMAP: Milestone[] = [
	{
		id: "M11",
		title: "Factor Research & Promotion",
		body: "A Factor Lab with Time-Series and Cross-Sectional scopes, point-in-time Universe binding, IC / Rank IC, turnover, decay, stability, and regime diagnostics. Promotion Decisions separate Candidate, Rejected, Research Validated, and Component Eligible. Architecture accepted; not yet implemented.",
	},
	{
		id: "M12",
		title: "Qlib-first Model Lab",
		body: "Controlled Model training with Microsoft Qlib as the primary workflow. Qualify portable WASI, portable ONNX, and Local Qlib Paper deployment profiles; artifacts that cannot export remain Research Only.",
	},
	{
		id: "M13",
		title: "Strategy & Portfolio Backtest",
		body: "Single-Instrument and Portfolio Strategy construction over promoted Factors and qualified Signals, with the Host Risk → Approved Target → Execution Plan boundary and portfolio attribution.",
	},
	{
		id: "M14",
		title: "Component Generation",
		body: "Turn eligible Factor, Model, and Strategy research objects into SDK projects, build, verify conformance, and prove numerical or behavioral equivalence before importing into the Component Library.",
	},
	{
		id: "M15",
		title: "Paper Trading & Execution",
		body: "Secure Paper Trading accounts and execution for OKX, A-share, and Alpaca with funding targets of CNY, USD, and USDT 1,000,000. No real orders are ever created.",
	},
	{
		id: "M16",
		title: "Trading Bot Runtime",
		body: "Immutable Bot Deployment Bundles, the Host Bot Supervisor, and one signed prebuilt adaq-bot-worker sidecar per active Bot, with a fail-closed lifecycle and causal Closed-Bar decision clocks.",
	},
	{
		id: "M17",
		title: "Monitoring & Operations",
		body: "Multidimensional health, append-only Operational Events, typed Alerts, a Notification Center, and the Operations Dashboard — without summing across currencies or granting trading authority from cache.",
	},
	{
		id: "M18",
		title: "V1 Acceptance",
		body: "Paper feedback reports, fault-injection and reconciliation drills, bilingual documentation, accessibility and performance budgets, release packaging, and supported-platform acceptance. Real Trading remains post-V1.",
	},
];

const METRICS_BACKTEST: Metric[] = [
	{ name: "Total return", id: "strategy.total-return@1.0.0", body: "Strategy equity change over the Backtest period." },
	{ name: "CAGR", id: "strategy.cagr@1.0.0", body: "Annualized compounded equity growth." },
	{ name: "Max drawdown", id: "strategy.max-drawdown@1.0.0", body: "Largest peak-to-trough equity decline." },
	{ name: "Sharpe", id: "strategy.sharpe@1.0.0", body: "Annualized excess return per unit of volatility." },
	{ name: "Sortino", id: "strategy.sortino@1.0.0", body: "Excess return per unit of downside deviation." },
	{ name: "Win rate", id: "strategy.win-rate@1.0.0", body: "Share of positive realized outcomes." },
];

const METRICS_FORECAST: Metric[] = [
	{ name: "Pearson IC", id: "forecast.pearson-ic@1.0.0", body: "Linear association between Score and realized Target." },
	{ name: "Spearman Rank IC", id: "forecast.spearman-rank-ic@1.0.0", body: "Rank association between Score and realized Target." },
	{ name: "ROC AUC", id: "forecast.roc-auc@1.0.0", body: "Ranking separation of positive vs negative labels." },
	{ name: "Brier Score", id: "forecast.brier-score@1.0.0", body: "Mean squared error of probability vs binary label." },
	{ name: "Log Loss", id: "forecast.log-loss@1.0.0", body: "Mean binary cross-entropy of predicted probabilities." },
	{ name: "MAE / RMSE", id: "forecast.mae@1.0.0", body: "Mean absolute and root-mean-squared Forecast error." },
];

const METRICS_VALIDATION: Metric[] = [
	{ name: "Sample-out return", id: "validation.average-sample-out-return@1.0.0", body: "Mean Strategy return across held-out windows or markets." },
	{ name: "Worst drawdown", id: "validation.worst-sample-out-drawdown@1.0.0", body: "Most negative max drawdown among held-out windows." },
	{ name: "Walk-forward", id: "method", body: "Refit and evaluate across rolling train/test folds with retained evidence." },
	{ name: "Cross-market", id: "method", body: "Compare behavior across the three supported markets with one Watchlist." },
];

const CAPABILITY_TICKER = [
	"160 indicators",
	"179 outputs",
	"3 markets",
	"content-addressed packages",
	"adaq:factor@2.0.0",
	"adaq:strategy@1.0.0",
	"TA-Lib v0.7.1",
	"exact Decimal values",
	"replay-grade provenance",
	"en-US + zh-CN",
];

/* ------------------------------------------------------------------ */
/* Small helpers                                                      */
/* ------------------------------------------------------------------ */

function Reveal({
	children,
	delay = 0,
	className,
}: {
	children: ReactNode;
	delay?: number;
	className?: string;
}) {
	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y: 24 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-80px" }}
			transition={{ duration: 0.5, delay, ease: "easeOut" }}
		>
			{children}
		</motion.div>
	);
}

function SectionHeading({
	eyebrow,
	title,
	subtitle,
}: {
	eyebrow: string;
	title: string;
	subtitle?: string;
}) {
	return (
		<div className="max-w-3xl mx-auto text-center mb-14">
			<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 mb-4">
				<Sparkles className="w-3.5 h-3.5" />
				{eyebrow}
			</div>
			<h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
				{title}
			</h2>
			{subtitle ? (
				<p className="mt-4 text-base text-slate-400 leading-relaxed">
					{subtitle}
				</p>
			) : null}
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<div className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))] antialiased selection:bg-cyan-500/30">
			<div className="fixed inset-0 -z-10 grid-bg opacity-60" />
			<div className="fixed inset-0 -z-10 dot-bg opacity-40" />

			<Nav scrolled={scrolled} />

			<main>
				<Hero />
				<CapabilityMarquee />
				<WhatIs />
				<Features />
				<ClosedLoop />
				<Markets />
				<Metrics />
				<Milestones />
				<Roadmap />
				<Developers />
				<GettingStarted />
				<Disclaimer />
			</main>

			<Footer />
		</div>
	);
}

/* ----------------------------- Nav ------------------------------- */

function Nav({ scrolled }: { scrolled: boolean }) {
	const links = [
		{ label: "Features", href: "#features" },
		{ label: "How it works", href: "#loop" },
		{ label: "Markets", href: "#markets" },
		{ label: "Research", href: "#metrics" },
		{ label: "Milestones", href: "#milestones" },
		{ label: "Developers", href: "#developers" },
	];

	return (
		<header
			className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
				scrolled
					? "bg-[hsl(var(--background))]/80 backdrop-blur-xl border-b border-white/10"
					: "bg-transparent"
			}`}
		>
			<nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
				<a href="#top" className="flex items-center gap-2.5 group">
					<span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/30">
						<Activity className="w-5 h-5 text-slate-950" />
					</span>
					<span className="text-lg font-bold tracking-tight text-white">
						Ada<span className="text-cyan-400">Q</span>
					</span>
				</a>

				<div className="hidden md:flex items-center gap-7 text-sm text-slate-300">
					{links.map((l) => (
						<a
							key={l.href}
							href={l.href}
							className="hover:text-cyan-300 transition-colors"
						>
							{l.label}
						</a>
					))}
				</div>

				<div className="flex items-center gap-3">
					<a
						href={DOCS_URL}
						className="hidden sm:inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors"
					>
						<BookOpen className="w-4 h-4" />
						Docs
					</a>
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold bg-white text-slate-950 hover:bg-cyan-300 transition-colors"
					>
						<GithubMark className="w-4 h-4" />
						GitHub
					</a>
				</div>
			</nav>
		</header>
	);
}

/* ----------------------------- Hero ------------------------------ */

function Hero() {
	return (
		<section
			id="top"
			className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 px-6"
		>
			<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
				<Reveal>
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 mb-6">
						<Sparkles className="w-3.5 h-3.5" />
						Ada Quant · V1
					</div>
					<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
						The local-first platform for{" "}
						<span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
							quantitative research
						</span>{" "}
						& simulation
					</h1>
					<p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-xl">
						AdaQ is an AI-powered quantitative trading platform for
						equities and digital crypto assets. V1 is a desktop app for
						reproducible research, backtesting, and simulation — it never
						places real orders.
					</p>

					<div className="mt-8 flex flex-wrap gap-3">
						<a
							href={GITHUB_RELEASES_URL}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 hover:opacity-90 transition shadow-lg shadow-cyan-500/20"
						>
							<Download className="w-4 h-4" />
							Get AdaQ
						</a>
						<a
							href={DOCS_URL}
							className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white border border-white/15 hover:border-cyan-400/50 hover:bg-white/5 transition"
						>
							Read the docs
							<ArrowRight className="w-4 h-4" />
						</a>
					</div>

					<div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
						<span className="inline-flex items-center gap-2">
							<Database className="w-4 h-4 text-cyan-400" />
							Local-first
						</span>
						<span className="inline-flex items-center gap-2">
							<Lock className="w-4 h-4 text-cyan-400" />
							No real orders
						</span>
						<span className="inline-flex items-center gap-2">
							<ShieldCheck className="w-4 h-4 text-cyan-400" />
							Immutable & auditable
						</span>
						<span className="inline-flex items-center gap-2">
							<Languages className="w-4 h-4 text-cyan-400" />
							EN / 中文
						</span>
					</div>
				</Reveal>

				<Reveal delay={0.1}>
					<RunProvenanceCard />
				</Reveal>
			</div>
		</section>
	);
}

function RunProvenanceCard() {
	const rows: { label: string; value: string }[] = [
		{ label: "Market Data Snapshot", value: "snap_9f3a…c1" },
		{ label: "Component Lock", value: "2 packages" },
		{ label: "Indicator Plan", value: "planHash 0x4b…e2" },
		{ label: "Feature Plan", value: "feature-plan@2.0.0" },
		{ label: "Execution Profile", value: "taker 0.10% · slip 1bp" },
		{ label: "Research Engine", value: "qlib@1.0.0" },
		{ label: "Seed", value: "0xC0FFEE" },
	];

	return (
		<div className="glass-panel rounded-2xl p-6 neon-border-cyan relative overflow-hidden">
			<div className="absolute -top-16 -right-16 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
			<div className="flex items-center justify-between mb-5">
				<div className="flex items-center gap-2">
					<FileCheck className="w-5 h-5 text-cyan-400" />
					<span className="font-semibold text-white">Backtest Run</span>
				</div>
				<span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
					<CheckCircle2 className="w-3.5 h-3.5" />
					Immutable
				</span>
			</div>

			<div className="space-y-3">
				{rows.map((r) => (
					<div
						key={r.label}
						className="flex items-center justify-between text-sm"
					>
						<span className="text-slate-400">{r.label}</span>
						<span className="font-mono text-cyan-200">{r.value}</span>
					</div>
				))}
			</div>

			<div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
				<span className="text-xs text-slate-500">
					Content-addressed & replay-grade
				</span>
				<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
					<History className="w-3.5 h-3.5" />
					Provenance bound
				</span>
			</div>
		</div>
	);
}

/* ----------------------- Capability marquee ---------------------- */

function CapabilityMarquee() {
	const items = [...CAPABILITY_TICKER, ...CAPABILITY_TICKER];
	return (
		<div className="border-y border-white/10 bg-white/[0.02] py-4 overflow-hidden">
			<div className="marquee-track flex gap-10 whitespace-nowrap w-max">
				{items.map((t, i) => (
					<span
						key={`${t}-${i}`}
						className="inline-flex items-center gap-2 text-sm text-slate-400"
					>
						<CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
						{t}
					</span>
				))}
			</div>
		</div>
	);
}

/* ----------------------------- What is --------------------------- */

function WhatIs() {
	const included = [
		"Inspect OKX Spot, China A-share, and U.S. equity market evidence",
		"Develop or import a versioned WASM Component",
		"Freeze exact Market Data Snapshots and Feature Plans",
		"Generate or import immutable Forecast Signal evidence",
		"Evaluate predictions and run a Dataset-first sandboxed Backtest",
		"Inspect persisted provenance and produce research-validation evidence",
	];

	const notIncluded = [
		"Factor research & promotion (Factor Lab) — M11",
		"Qlib Model training — M12",
		"Portfolio Strategies — M13",
		"Paper Trading accounts & execution — M15",
		"Supervised Trading Bots — M16",
		"Marketplace publishing & real-money trading — post-V1",
	];

	return (
		<section id="what" className="px-6 py-24">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="What AdaQ is"
					title="A research, backtesting & simulation desktop app"
					subtitle="AdaQ V1 is local-first. The closed loop you can use today is entirely research and simulation — no broker connection, no order routing, no real money."
				/>

				<div className="grid md:grid-cols-2 gap-6">
					<Reveal>
						<div className="glass-panel rounded-2xl p-7 h-full">
							<div className="flex items-center gap-2 mb-5 text-emerald-300">
								<CheckCircle2 className="w-5 h-5" />
								<h3 className="font-semibold text-white">
									Included in V1 (M1–M10)
								</h3>
							</div>
							<ul className="space-y-3">
								{included.map((t) => (
									<li
										key={t}
										className="flex items-start gap-3 text-sm text-slate-300"
									>
										<CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
										{t}
									</li>
								))}
							</ul>
						</div>
					</Reveal>

					<Reveal delay={0.1}>
						<div className="glass-panel rounded-2xl p-7 h-full">
							<div className="flex items-center gap-2 mb-5 text-amber-300">
								<AlertTriangle className="w-5 h-5" />
								<h3 className="font-semibold text-white">
									Roadmap (M11–M18), not in V1
								</h3>
							</div>
							<ul className="space-y-3">
								{notIncluded.map((t) => (
									<li
										key={t}
										className="flex items-start gap-3 text-sm text-slate-300"
									>
										<AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
										{t}
									</li>
								))}
							</ul>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

/* --------------------------- Features ---------------------------- */

function Features() {
	return (
		<section id="features" className="px-6 py-24">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Capabilities"
					title="Built for trustworthy quantitative research"
					subtitle="Deterministic components, immutable runs, and inspectable provenance — every value is exact and every result is reproducible."
				/>

				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
					{FEATURES.map((f, i) => (
						<Reveal key={f.title} delay={(i % 3) * 0.06}>
							<div className="glass-panel rounded-2xl p-6 h-full hover:border-cyan-400/40 transition-colors group">
								<div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 grid place-items-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
									<f.icon className="w-5 h-5 text-cyan-300" />
								</div>
								<h3 className="font-semibold text-white mb-2 leading-snug">
									{f.title}
								</h3>
								<p className="text-sm text-slate-400 leading-relaxed">
									{f.body}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ------------------------- Closed loop --------------------------- */

function ClosedLoop() {
	return (
		<section
			id="loop"
			className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent"
		>
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="How it works"
					title="The Research-to-Paper closed loop"
					subtitle="AdaQ binds every stage to immutable evidence so a Run can be reproduced, audited, and replayed exactly. Paper Trading and live Bots arrive in later milestones."
				/>

				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
					{LOOP.map((step, i) => (
						<Reveal key={step.title} delay={(i % 4) * 0.06}>
							<div className="glass-panel rounded-2xl p-6 h-full relative">
								<div className="flex items-center justify-between mb-3">
									<span className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-500/20 text-cyan-300 text-sm font-bold">
										{i + 1}
									</span>
									<Workflow className="w-4 h-4 text-slate-500" />
								</div>
								<h3 className="font-semibold text-white mb-1.5 text-[15px] leading-snug">
									{step.title}
								</h3>
								<p className="text-sm text-slate-400 leading-relaxed">
									{step.body}
								</p>
							</div>
						</Reveal>
					))}
				</div>

				<Reveal>
					<div className="mt-8 flex items-center justify-center gap-3 text-sm text-slate-400">
						<Layers className="w-4 h-4 text-cyan-400" />
						Components · Feature Slots · Indicator Plans · Forecast Signal
						Datasets — all content-addressed and version-pinned
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ---------------------------- Markets ---------------------------- */

function Markets() {
	return (
		<section id="markets" className="px-6 py-24">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Multi-market (M9)"
					title="One Watchlist across three markets"
					subtitle="Source, Canonical, Quality, and immutable Snapshot evidence are preserved for every market, with venue calendars and point-in-time universes kept explicit."
				/>

				<div className="grid md:grid-cols-3 gap-5">
					{MARKETS.map((m, i) => (
						<Reveal key={m.name} delay={i * 0.08}>
							<div className="glass-panel rounded-2xl p-7 h-full">
								<div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 grid place-items-center mb-5">
									<m.icon className="w-6 h-6 text-cyan-300" />
								</div>
								<h3 className="font-semibold text-white text-lg">
									{m.name}
								</h3>
								<div className="text-xs font-mono text-cyan-300/80 mb-3">
									{m.via}
								</div>
								<p className="text-sm text-slate-400 leading-relaxed">
									{m.body}
								</p>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ---------------------------- Metrics ---------------------------- */

function Metrics() {
	return (
		<section
			id="metrics"
			className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent"
		>
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Research & metrics"
					title="Measured, not marketed"
					subtitle="AdaQ reports versioned, documented metrics for backtests, forecast evaluation, and validation. Every metric carries an explicit evidence state — simulated results never guarantee future performance."
				/>

				<div className="grid lg:grid-cols-3 gap-6">
					<MetricColumn
						icon={LineChart}
						title="Backtest strategy"
						metrics={METRICS_BACKTEST}
					/>
					<MetricColumn
						icon={Microscope}
						title="Forecast evaluation"
						metrics={METRICS_FORECAST}
					/>
					<MetricColumn
						icon={Gauge}
						title="Validation"
						metrics={METRICS_VALIDATION}
					/>
				</div>

				<Reveal>
					<div className="mt-10 glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-slate-400">
						<div className="flex items-center gap-2 text-cyan-300">
							<Sliders className="w-5 h-5" />
							<span className="font-semibold text-white">
								TA-Lib v0.7.1
							</span>
						</div>
						<p className="flex-1">
							adaq-indicator-catalog@1.0.0 ships{" "}
							<span className="text-cyan-300 font-semibold">
								160 indicators
							</span>{" "}
							and{" "}
							<span className="text-cyan-300 font-semibold">
								179 outputs
							</span>{" "}
							with documented Warmup, Feature Slots, and frozen
							planHash.
						</p>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

function MetricColumn({
	icon: Icon,
	title,
	metrics,
}: {
	icon: LucideIcon;
	title: string;
	metrics: Metric[];
}) {
	return (
		<Reveal>
			<div className="glass-panel rounded-2xl p-6 h-full">
				<div className="flex items-center gap-2 mb-5 text-cyan-300">
					<Icon className="w-5 h-5" />
					<h3 className="font-semibold text-white">{title}</h3>
				</div>
				<ul className="space-y-4">
					{metrics.map((m) => (
						<li key={m.name}>
							<div className="flex items-baseline justify-between gap-3">
								<span className="text-sm font-medium text-slate-200">
									{m.name}
								</span>
								<code className="text-[10px] text-cyan-300/70 font-mono shrink-0">
									{m.id}
								</code>
							</div>
							<p className="text-xs text-slate-500 mt-1 leading-relaxed">
								{m.body}
							</p>
						</li>
					))}
				</ul>
			</div>
		</Reveal>
	);
}

/* -------------------------- Milestones --------------------------- */

function Milestones() {
	return (
		<section id="milestones" className="px-6 py-24">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Delivered (M1–M10)"
					title="What's implemented today"
					subtitle="M1 through M10 form the current closed loop: versioned components, deterministic runs, TA-Lib, model research, multi-market data, and feature engineering."
				/>

				<div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
					{MILESTONES.map((m, i) => (
						<Reveal key={m.id} delay={(i % 2) * 0.06}>
							<div className="flex gap-4 glass-panel rounded-xl p-5 h-full">
								<div className="shrink-0">
									<span className="grid place-items-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 text-sm font-bold">
										{m.id}
									</span>
								</div>
								<div>
									<h3 className="font-semibold text-white mb-1">
										{m.title}
									</h3>
									<p className="text-sm text-slate-400 leading-relaxed">
										{m.body}
									</p>
								</div>
							</div>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ---------------------------- Roadmap ---------------------------- */

function Roadmap() {
	return (
		<section
			id="roadmap"
			className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent"
		>
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Roadmap (M11–M18)"
					title="The path to V1 acceptance"
					subtitle="Factor research, Qlib training, portfolio backtests, component generation, Paper Trading, Bot runtime, monitoring, and final acceptance. Real Trading remains a separate, post-V1 qualification."
				/>

				<div className="relative">
					<div className="hidden md:block absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/40 to-blue-500/10" />
					<div className="space-y-4">
						{ROADMAP.map((m, i) => (
							<Reveal key={m.id} delay={(i % 2) * 0.05}>
								<div className="flex gap-5 items-start">
									<div className="shrink-0 relative z-10">
										<span className="grid place-items-center w-14 h-14 rounded-full bg-[hsl(var(--background))] border border-cyan-500/30 text-cyan-300 text-sm font-bold">
											{m.id}
										</span>
									</div>
									<div className="glass-panel rounded-xl p-5 flex-1">
										<h3 className="font-semibold text-white mb-1">
											{m.title}
										</h3>
										<p className="text-sm text-slate-400 leading-relaxed">
											{m.body}
										</p>
									</div>
								</div>
							</Reveal>
						))}
					</div>
				</div>

				<Reveal>
					<div className="mt-10 flex items-center justify-center gap-3 text-sm text-slate-400">
						<Rocket className="w-4 h-4 text-cyan-400" />
						Live Trading is intentionally out of scope for V1
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* --------------------------- Developers -------------------------- */

function Developers() {
	const cliLines = [
		"adaq-component new factor my-factor",
		"cd my-factor",
		"adaq-component build",
		"adaq-component verify dist/my-factor-0.1.0.adaq",
	];

	const manifestSnippet = `{
  "featureSlots": [
    { "name": "close", "source": { "kind": "market", "field": "close" } },
    { "name": "ema",   "source": { "kind": "builtin", "indicator": "ema",
              "output": "value", "inputs": { "real-0": "close" },
              "parameters": { "time-period": 20 } } },
    { "name": "change", "source": { "kind": "external",
              "dependencyAlias": "change-5", "output": "close-change" } }
  ]
}`;

	const docLinks = [
		{ label: "Component SDK", href: `${GITHUB_URL}/tree/main/src-tauri/crates/adaq-component-sdk` },
		{ label: "CLI Tooling", href: `${GITHUB_URL}/tree/main/src-tauri/crates/adaq-component-tooling` },
		{ label: "Executable Examples", href: `${GITHUB_URL}/tree/main/examples/components` },
	];

	return (
		<section id="developers" className="px-6 py-24">
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="For developers"
					title="Author deterministic WASM components"
					subtitle="Components are written in Rust, built for wasm32-unknown-unknown, and verified with the adaq-component CLI. The desktop app imports the finished .adaq package — it is not a code editor."
				/>

				<div className="grid lg:grid-cols-2 gap-6">
					<Reveal>
						<div className="glass-panel rounded-2xl p-6 h-full">
							<div className="flex items-center gap-2 mb-4 text-cyan-300">
								<Terminal className="w-5 h-5" />
								<h3 className="font-semibold text-white">
									Build & verify
								</h3>
							</div>
							<div className="rounded-xl bg-slate-950/80 border border-white/10 p-4 font-mono text-sm text-cyan-200 overflow-x-auto">
								{cliLines.map((line) => (
									<div key={line} className="whitespace-pre">
										<span className="text-slate-600">$ </span>
										{line}
									</div>
								))}
							</div>
							<p className="mt-4 text-sm text-slate-400 leading-relaxed">
								<code className="text-cyan-300">build</code> runs
								component tests, compiles to wasm32, runs host
								conformance, and emits{" "}
								<code className="text-cyan-300">dist/*.adaq</code>.{" "}
								<code className="text-cyan-300">verify</code> validates
								an existing package and can check the SemVer contract
								with <code className="text-cyan-300">--previous</code>.
							</p>
						</div>
					</Reveal>

					<Reveal delay={0.1}>
						<div className="glass-panel rounded-2xl p-6 h-full">
							<div className="flex items-center gap-2 mb-4 text-cyan-300">
								<Code2 className="w-5 h-5" />
								<h3 className="font-semibold text-white">
									Strategy Feature Slots
								</h3>
							</div>
							<div className="rounded-xl bg-slate-950/80 border border-white/10 p-4 font-mono text-[13px] text-cyan-200 overflow-x-auto">
								<pre className="whitespace-pre">{manifestSnippet}</pre>
							</div>
							<p className="mt-4 text-sm text-slate-400 leading-relaxed">
								A Strategy's ordered Feature Slots are its complete ABI
								contract. Slots bind market fields, Catalog Indicators,
								external Factor outputs, or Forecast Signals — users
								configure only declared parameters.
							</p>
						</div>
					</Reveal>
				</div>

				<Reveal>
					<div className="mt-6 flex flex-wrap items-center gap-3">
						<span className="text-sm text-slate-400 inline-flex items-center gap-2">
							<Wrench className="w-4 h-4 text-cyan-400" />
							Documentation:
						</span>
						{docLinks.map((d) => (
							<a
								key={d.label}
								href={d.href}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-slate-200 border border-white/10 hover:border-cyan-400/50 hover:bg-white/5 transition"
							>
								{d.label}
								<ArrowUpRight className="w-3.5 h-3.5" />
							</a>
						))}
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ------------------------- Getting started ---------------------- */

function GettingStarted() {
	const steps: { icon: LucideIcon; title: string; code?: string; body: string }[] = [
		{
			icon: Wrench,
			title: "Prerequisites",
			body: "Install the Tauri 2 desktop toolchain, Rust stable, Node.js 20+ and pnpm 11. For component development add the wasm32-unknown-unknown target and cargo-component.",
		},
		{
			icon: Download,
			title: "Install",
			code: "pnpm install --frozen-lockfile",
			body: "Install frontend and native dependencies reproducibly.",
		},
		{
			icon: Play,
			title: "Run (dev)",
			code: "pnpm tauri dev",
			body: "Starts the Vite dev server and opens the native desktop window.",
		},
		{
			icon: Rocket,
			title: "Build (release)",
			code: "pnpm run build && pnpm tauri build",
			body: "Strict type-check, then bundle a signed desktop installer for your platform.",
		},
	];

	return (
		<section
			id="start"
			className="px-6 py-24 bg-gradient-to-b from-white/[0.02] to-transparent"
		>
			<div className="max-w-7xl mx-auto">
				<SectionHeading
					eyebrow="Getting started"
					title="Build AdaQ from source"
					subtitle="AdaQ is a desktop app (Tauri 2 + React 19) with a Rust core. On first launch, sign in with your Supabase account — email and password only. No real trading credentials are ever requested."
				/>

				<div className="grid md:grid-cols-2 gap-5">
					{steps.map((s, i) => (
						<Reveal key={s.title} delay={(i % 2) * 0.06}>
							<div className="glass-panel rounded-2xl p-6 h-full">
								<div className="flex items-center gap-3 mb-3">
									<div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 grid place-items-center">
										<s.icon className="w-5 h-5 text-cyan-300" />
									</div>
									<h3 className="font-semibold text-white">
										{s.title}
									</h3>
								</div>
								{s.code ? (
									<div className="rounded-lg bg-slate-950/80 border border-white/10 px-3 py-2 font-mono text-sm text-cyan-200 mb-3 overflow-x-auto">
										{s.code}
									</div>
								) : null}
								<p className="text-sm text-slate-400 leading-relaxed">
									{s.body}
								</p>
							</div>
						</Reveal>
					))}
				</div>

				<Reveal>
					<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
						<a
							href={GITHUB_RELEASES_URL}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-600 text-slate-950 hover:opacity-90 transition shadow-lg shadow-cyan-500/20"
						>
							<Download className="w-4 h-4" />
							Download release
						</a>
						<a
							href={`${GITHUB_URL}/tree/main`}
							target="_blank"
							rel="noreferrer"
							className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white border border-white/15 hover:border-cyan-400/50 hover:bg-white/5 transition"
						>
							<GitBranch className="w-4 h-4" />
							Browse source
						</a>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* --------------------------- Disclaimer -------------------------- */

function Disclaimer() {
	return (
		<section className="px-6 py-16">
			<div className="max-w-4xl mx-auto">
				<Reveal>
					<div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-6 flex gap-4">
						<AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
						<div className="text-sm text-slate-300 leading-relaxed">
							<p className="font-semibold text-amber-200 mb-1">
								Educational purposes only
							</p>
							AdaQ is provided for educational and research purposes
							only. It does not constitute financial advice, and nothing
							in it should be interpreted as a recommendation to buy,
							sell, or hold any security or digital asset. Historical
							performance and simulated backtest results do not
							guarantee future results. You use this software entirely at
							your own risk.
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ----------------------------- Footer ---------------------------- */

function Footer() {
	const cols: { title: string; links: { label: string; href: string }[] }[] = [
		{
			title: "Product",
			links: [
				{ label: "Features", href: "#features" },
				{ label: "How it works", href: "#loop" },
				{ label: "Markets", href: "#markets" },
				{ label: "Milestones", href: "#milestones" },
			],
		},
		{
			title: "Develop",
			links: [
				{ label: "Component SDK", href: `${GITHUB_URL}/tree/main/src-tauri/crates/adaq-component-sdk` },
				{ label: "CLI Tooling", href: `${GITHUB_URL}/tree/main/src-tauri/crates/adaq-component-tooling` },
				{ label: "Examples", href: `${GITHUB_URL}/tree/main/examples/components` },
				{ label: "Roadmap", href: `${GITHUB_URL}/tree/main/docs/v1-roadmap.md` },
			],
		},
		{
			title: "Project",
			links: [
				{ label: "GitHub", href: GITHUB_URL },
				{ label: "Releases", href: GITHUB_RELEASES_URL },
				{ label: "Documentation", href: DOCS_URL },
				{ label: "License", href: `${GITHUB_URL}/blob/main/LICENSE` },
			],
		},
	];

	return (
		<footer className="border-t border-white/10 px-6 py-14">
			<div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
				<div>
					<div className="flex items-center gap-2.5 mb-4">
						<span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600">
							<Activity className="w-5 h-5 text-slate-950" />
						</span>
						<span className="text-lg font-bold text-white">
							Ada<span className="text-cyan-400">Q</span>
						</span>
					</div>
					<p className="text-sm text-slate-400 leading-relaxed max-w-xs">
						Ada Quant — an AI-powered quantitative trading platform for
						equities and digital crypto assets. Local-first research,
						backtesting, and simulation.
					</p>
					<div className="mt-4 flex items-center gap-3 text-slate-500">
						<a
							href={GITHUB_URL}
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub"
							className="hover:text-cyan-300 transition-colors"
						>
							<GithubMark className="w-5 h-5" />
						</a>
						<span className="inline-flex items-center gap-1.5 text-xs">
							<Languages className="w-4 h-4" />
							EN / 中文
						</span>
					</div>
				</div>

				{cols.map((col) => (
					<div key={col.title}>
						<h4 className="text-sm font-semibold text-white mb-4">
							{col.title}
						</h4>
						<ul className="space-y-2.5">
							{col.links.map((l) => (
								<li key={l.label}>
									<a
										href={l.href}
										target={l.href.startsWith("http") ? "_blank" : undefined}
										rel="noreferrer"
										className="text-sm text-slate-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1"
									>
										{l.label}
										{l.href.startsWith("http") ? (
											<ArrowUpRight className="w-3 h-3" />
										) : null}
									</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
				<span>
					AdaQ is open source under its repository LICENSE. Educational use
					only.
				</span>
				<span className="inline-flex items-center gap-1.5">
					<BookOpen className="w-3.5 h-3.5" />
					Built with Tauri 2 + React 19
				</span>
			</div>
		</footer>
	);
}
