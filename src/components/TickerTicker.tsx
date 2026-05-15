import { Activity, LineChart, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WATCHED_SYMBOLS = [
	"BTCUSDT",
	"ETHUSDT",
	"BNBUSDT",
	"SOLUSDT",
	"XRPUSDT",
	"ADAUSDT",
	"AVAXUSDT",
	"DOGEUSDT",
	"DOTUSDT",
	"TRXUSDT",
];

const SYMBOL_COLORS: Record<string, string> = {
	BTCUSDT: "from-yellow-400 to-orange-500",
	ETHUSDT: "from-purple-400 to-pink-500",
	BNBUSDT: "from-orange-500 to-red-500",
	SOLUSDT: "from-teal-400 to-emerald-500",
	XRPUSDT: "from-red-400 to-orange-500",
	ADAUSDT: "from-blue-400 to-cyan-500",
	AVAXUSDT: "from-purple-500 to-pink-500",
	DOGEUSDT: "from-yellow-500 to-green-500",
	DOTUSDT: "from-indigo-400 to-blue-500",
	TRXUSDT: "from-teal-400 to-green-500",
};

type TickerData = {
	s: string;
	c: string;
	P: string;
	l: string;
	h: string;
};

function formatPrice(n: number): string {
	if (n >= 1000)
		return n.toLocaleString("en-US", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		});
	if (n >= 1) return n.toFixed(2);
	return n.toFixed(4);
}

const INITIAL_PRICES: Record<string, string> = {
	BTCUSDT: "63420.50",
	ETHUSDT: "3456.20",
	BNBUSDT: "612.80",
	SOLUSDT: "143.50",
	XRPUSDT: "2.34",
	ADAUSDT: "0.45",
	AVAXUSDT: "34.20",
	DOGEUSDT: "0.18",
	DOTUSDT: "7.85",
	TRXUSDT: "0.0",
};

export default function TickerTicker() {
	const [tickers, setTickers] = useState<TickerData[]>(() =>
		WATCHED_SYMBOLS.map((symbol) => ({
			s: symbol,
			c: INITIAL_PRICES[symbol] ?? "0",
			l: "0",
			h: "0",
			P: "0",
		})),
	);
	const [isConnected, setIsConnected] = useState(false);
	const wsRef = useRef<WebSocket | null>(null);
	const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
		undefined,
	);

	useEffect(() => {
		let mounted = true;

		function connect() {
			const streams = WATCHED_SYMBOLS.map(
				(s) => `${s.toLowerCase()}@ticker`,
			).join("/");
			const ws = new WebSocket(
				`wss://stream.binance.com:9443/stream?streams=${streams}`,
			);
			wsRef.current = ws;

			ws.onopen = () => {
				if (mounted) setIsConnected(true);
			};

			ws.onmessage = (event) => {
				try {
					const msg = JSON.parse(event.data);
					const ticker = msg.data as TickerData;
					setTickers((prev) =>
						prev.map((pt) => (pt.s === ticker.s ? ticker : pt)),
					);
				} catch {
					// Ignore parse errors
				}
			};

			ws.onclose = () => {
				if (mounted) setIsConnected(false);
				wsRef.current = null;
				reconnectTimerRef.current = setTimeout(connect, 3000);
			};

			ws.onerror = () => {
				ws.close();
			};
		}

		connect();

		return () => {
			mounted = false;
			clearTimeout(reconnectTimerRef.current);
			wsRef.current?.close();
			wsRef.current = null;
		};
	}, []);

	const renderTickerCard = (ticker: TickerData) => {
		const price = parseFloat(ticker.c);
		const change = parseFloat(ticker.P);
		const isUp = change >= 0;
		const colorClass = SYMBOL_COLORS[ticker.s] || "from-cyan-400 to-blue-500";

		return (
			<div
				key={ticker.s}
				className="flex-shrink-0 w-44 p-3 rounded-xl bg-slate-800/80 border border-cyan-500/20 hover:bg-slate-800 hover:border-cyan-400/50 shadow-lg shadow-black/20 transition-all"
			>
				<div className="flex items-center justify-between mb-2">
					<div className="flex items-center gap-1.5">
						<span
							className={`text-xs font-bold bg-gradient-to-r ${colorClass} bg-clip-text text-transparent`}
						>
							{ticker.s.split("USDT")[0]}
						</span>
						{isUp ? (
							<TrendingUp className="w-2.5 h-2.5 text-green-400" />
						) : (
							<TrendingDown className="w-2.5 h-2.5 text-red-400" />
						)}
					</div>
					<span
						className={`text-xs font-bold ${isUp ? "text-green-400" : "text-red-400"}`}
					>
						{isUp ? "+" : ""}
						{change.toFixed(2)}%
					</span>
				</div>

				<div className="text-sm font-bold text-white mb-1.5">
					${formatPrice(price)}
				</div>

				<div className="flex justify-between text-[10px] text-slate-400">
					<span>L ${formatPrice(Number(ticker.l))}</span>
					<span>H ${formatPrice(Number(ticker.h))}</span>
				</div>
			</div>
		);
	};

	return (
		<div className="py-12 px-6 border-t border-white/10 bg-slate-950">
			<div className="max-w-7xl mx-auto">
				<div className="flex items-center justify-between mb-6">
					<div className="flex items-center gap-2 text-cyan-400">
						<Activity className="w-4 h-4" />
						<span className="text-sm font-bold">Live Market Data</span>
						<span
							className={`ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
								isConnected
									? "bg-green-500/30 text-green-400"
									: "bg-yellow-500/30 text-yellow-400"
							}`}
						>
							{isConnected ? "LIVE" : "Connecting..."}
						</span>
					</div>
					<LineChart className="w-5 h-5 text-slate-500" />
				</div>

				<div className="relative overflow-hidden">
					<div
						className="marquee-track flex gap-4"
						style={{ width: `${tickers.length * 2 * (176 + 16)}px` }}
					>
						{[...tickers, ...tickers].map((ticker, i) => (
							<div key={`${ticker.s}-${i}`} className="flex-shrink-0">
								{renderTickerCard(ticker)}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
