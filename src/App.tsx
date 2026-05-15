import { motion } from "framer-motion";
import { 
  Terminal, 
  LineChart, 
  Shield, 
  Zap, 
  Monitor, 
  Apple, 
  Download,
  ChevronRight,
  Activity,
  Cpu
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">AdaQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#platforms" className="hover:text-cyan-400 transition-colors">Platforms</a>
            <a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-sm font-medium transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Get App</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 translate-x-1/4 -translate-y-1/4 w-[500px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              v2.0 Desktop App Now Available
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter leading-[1.1] mb-6">
              Automate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500 glow-text">
                Trading Edge
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
              Institutional-grade quantitative trading platform. Execute sophisticated algorithms across multiple cryptocurrency exchanges with zero latency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_40px_rgba(0,240,255,0.3)] hover:shadow-[0_0_60px_rgba(0,240,255,0.5)]">
                <Download className="w-5 h-5" />
                Download Desktop App
              </button>
              <button className="px-8 py-4 rounded-xl glass-panel hover:bg-white/5 font-semibold flex items-center justify-center gap-2 transition-all">
                View Documentation
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </motion.div>

          {/* Hero Visual Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] w-full flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 rounded-2xl blur-2xl" />
            <div className="relative w-full aspect-square max-w-[500px] rounded-2xl glass-panel border border-white/10 p-6 shadow-2xl flex flex-col overflow-hidden">
              <div className="flex gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 space-y-4 font-mono text-sm">
                <div className="flex text-cyan-400"><span className="text-slate-500 mr-2">$</span> adaq init strategy --template macd-rsi</div>
                <div className="text-slate-400">Initializing AdaQ workspace...</div>
                <div className="text-slate-400">Loading historical data (Binance, OKX)...</div>
                <div className="flex text-green-400"><span className="text-slate-500 mr-2">❯</span> Backtest completed in 2.4s</div>
                <div className="text-slate-400 mt-4 border-t border-white/10 pt-4">
                  <div className="flex justify-between"><span>Win Rate:</span> <span className="text-white">68.4%</span></div>
                  <div className="flex justify-between"><span>Profit Factor:</span> <span className="text-white">2.14</span></div>
                  <div className="flex justify-between"><span>Max Drawdown:</span> <span className="text-red-400">-4.2%</span></div>
                </div>
                <div className="flex text-cyan-400 mt-4"><span className="text-slate-500 mr-2">$</span> adaq deploy --live</div>
                <div className="text-indigo-400 animate-pulse">Connecting to exchange API...</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">Built for <span className="text-cyan-400">Performance</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Everything you need to build, test, and deploy algorithmic trading strategies without compromising on execution speed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Terminal className="w-6 h-6 text-cyan-400" />,
                title: "Code or Visual Builder",
                desc: "Write strategies in Python/TypeScript or use our node-based visual logic builder for rapid prototyping."
              },
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: "Zero-Latency Execution",
                desc: "Written in Rust with direct memory access to ensure your trades execute milliseconds faster than the market."
              },
              {
                icon: <LineChart className="w-6 h-6 text-indigo-400" />,
                title: "Advanced Backtesting",
                desc: "Tick-level historical data across 20+ exchanges. Simulate slippage, fees, and market impact accurately."
              },
              {
                icon: <Shield className="w-6 h-6 text-green-400" />,
                title: "Bank-Grade Security",
                desc: "API keys are encrypted locally. The desktop app connects directly to exchanges—we never see your keys."
              },
              {
                icon: <Activity className="w-6 h-6 text-red-400" />,
                title: "Real-time Monitoring",
                desc: "Beautiful dashboards to track your portfolio, active positions, and algorithmic performance in real-time."
              },
              {
                icon: <Cpu className="w-6 h-6 text-purple-400" />,
                title: "AI Optimization",
                desc: "Utilize built-in machine learning models to optimize strategy parameters and adapt to market regimes."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-colors group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section id="platforms" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Native Desktop Experience</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-16">
            AdaQ is built as a native application for maximum performance and security. Run it locally on your machine 24/7.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {/* macOS */}
            <div className="w-full sm:w-72 glass-panel p-8 rounded-3xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
              <Apple className="w-16 h-16 mb-6 text-slate-200" />
              <h3 className="text-2xl font-bold mb-2">macOS</h3>
              <p className="text-slate-400 text-sm mb-8">Apple Silicon & Intel</p>
              <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 font-medium transition-colors">
                Download .dmg
              </button>
            </div>

            {/* Windows */}
            <div className="w-full sm:w-72 glass-panel p-8 rounded-3xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />
              <Monitor className="w-16 h-16 mb-6 text-cyan-400" />
              <h3 className="text-2xl font-bold mb-2">Windows</h3>
              <p className="text-slate-400 text-sm mb-8">Windows 10 / 11</p>
              <button className="w-full py-3 rounded-xl bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 font-medium transition-colors border border-cyan-500/30">
                Download .exe
              </button>
            </div>

            {/* Linux */}
            <div className="w-full sm:w-72 glass-panel p-8 rounded-3xl flex flex-col items-center hover:-translate-y-2 transition-transform duration-300">
              <Terminal className="w-16 h-16 mb-6 text-slate-200" />
              <h3 className="text-2xl font-bold mb-2">Linux</h3>
              <p className="text-slate-400 text-sm mb-8">Debian / Ubuntu / Arch</p>
              <button className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 font-medium transition-colors">
                Download .AppImage
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-indigo-900/40 to-cyan-900/40 border border-white/10 p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[80px] rounded-full pointer-events-none" />
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 relative z-10">Start Trading Smarter</h2>
          <p className="text-slate-300 text-lg mb-10 relative z-10 max-w-xl mx-auto">
            Join thousands of algorithmic traders who trust AdaQ for their automated trading operations.
          </p>
          <button className="px-8 py-4 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold flex items-center justify-center gap-2 transition-all mx-auto relative z-10">
            Get AdaQ for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-sm text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center">
                <Activity className="w-3 h-3 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-200">AdaQ</span>
            </div>
            <p className="max-w-xs mb-6">
              Empowering retail traders with institutional-grade quantitative tools.
            </p>
            <p>© 2026 Ada Quant Trading. All rights reserved.</p>
          </div>
          <div>
            <h4 className="text-slate-200 font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Download</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Supported Exchanges</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-200 font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Strategy Library</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Community Discord</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
