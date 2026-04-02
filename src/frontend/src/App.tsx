import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  CheckCircle,
  Menu,
  Send,
  Shield,
  Star,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const TELEGRAM_LINK = "https://t.me/+ZrjV0qW-bKg0NjM1";

// ─── Animated Candlestick Chart ───────────────────────────────────────────────
function CandlestickChart() {
  const candles = [
    { x: 30, open: 140, close: 110, high: 100, low: 150, bullish: true },
    { x: 70, open: 120, close: 145, high: 105, low: 155, bullish: false },
    { x: 110, open: 135, close: 100, high: 90, low: 145, bullish: true },
    { x: 150, open: 105, close: 130, high: 95, low: 140, bullish: false },
    { x: 190, open: 120, close: 85, high: 75, low: 130, bullish: true },
    { x: 230, open: 90, close: 115, high: 80, low: 125, bullish: false },
    { x: 270, open: 105, close: 80, high: 70, low: 115, bullish: true },
    { x: 310, open: 85, close: 110, high: 75, low: 120, bullish: false },
    { x: 350, open: 100, close: 75, high: 65, low: 110, bullish: true },
    { x: 390, open: 80, close: 55, high: 45, low: 90, bullish: true },
  ];

  return (
    <div className="relative w-full rounded-xl border border-border bg-card p-4 shadow-card overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-neon-blue/20 flex items-center justify-center">
            <BarChart2 className="w-3 h-3 text-neon-blue" />
          </div>
          <span className="text-sm font-bold text-foreground">EUR/USD</span>
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30 text-xs">
            CALL
          </Badge>
        </div>
        <div className="text-right">
          <div className="text-xs text-muted-foreground">WIN RATE</div>
          <div className="text-sm font-bold text-neon-green text-glow-green">
            85%
          </div>
        </div>
      </div>

      <svg
        width="100%"
        viewBox="0 0 430 180"
        preserveAspectRatio="xMidYMid meet"
        className="overflow-visible"
        role="img"
        aria-label="EUR/USD candlestick chart showing upward trend"
      >
        <title>EUR/USD Candlestick Chart</title>
        {[0, 45, 90, 135, 180].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="430"
            y2={y}
            stroke="oklch(0.25 0.04 240)"
            strokeWidth="0.5"
          />
        ))}
        {["1.0850", "1.0900", "1.0950", "1.1000"].map((label, idx) => (
          <text
            key={label}
            x="420"
            y={idx * 45 + 14}
            fontSize="7"
            fill="oklch(0.55 0.025 240)"
            textAnchor="end"
          >
            {label}
          </text>
        ))}

        <polyline
          className="line-path"
          points="30,140 70,120 110,100 150,105 190,85 230,90 270,75 310,80 350,65 390,50"
          fill="none"
          stroke="oklch(0.72 0.14 220)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />

        {candles.map((c, idx) => {
          const bodyTop = Math.min(c.open, c.close);
          const bodyHeight = Math.abs(c.open - c.close);
          const color = c.bullish
            ? "oklch(0.82 0.19 155)"
            : "oklch(0.65 0.22 25)";
          return (
            <g key={c.x}>
              <line
                x1={c.x}
                y1={c.high}
                x2={c.x}
                y2={c.low}
                stroke={color}
                strokeWidth="1"
              />
              <rect
                className="candle"
                x={c.x - 8}
                y={bodyTop}
                width="16"
                height={Math.max(bodyHeight, 3)}
                fill={color}
                style={{ animationDelay: `${idx * 0.08}s` }}
                rx="1"
              />
            </g>
          );
        })}

        <circle
          cx="390"
          cy="50"
          r="5"
          fill="oklch(0.82 0.19 155)"
          opacity="0.9"
        />
        <circle
          cx="390"
          cy="50"
          r="10"
          fill="none"
          stroke="oklch(0.82 0.19 155)"
          strokeWidth="1"
          opacity="0.5"
        >
          <animate
            attributeName="r"
            values="5;14;5"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.8;0;0.8"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
        <text
          x="398"
          y="46"
          fontSize="8"
          fill="oklch(0.82 0.19 155)"
          fontWeight="bold"
        >
          ENTRY
        </text>
      </svg>

      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>Expiry: 15 min</span>
        <span className="text-neon-green font-semibold">+87% Payout</span>
        <span>Volume: 2.4K</span>
      </div>
    </div>
  );
}

// ─── Ticker Bar ───────────────────────────────────────────────────────────────
function TickerBar() {
  const tickers = [
    { pair: "EUR/USD", value: "1.0921", change: "+0.12%", up: true },
    { pair: "GBP/USD", value: "1.2743", change: "+0.08%", up: true },
    { pair: "BTC/USD", value: "67,420", change: "-0.34%", up: false },
    { pair: "XAU/USD", value: "2,341", change: "+0.21%", up: true },
    { pair: "USD/JPY", value: "149.87", change: "-0.06%", up: false },
    { pair: "ETH/USD", value: "3,512", change: "+1.24%", up: true },
    { pair: "AUD/USD", value: "0.6542", change: "+0.15%", up: true },
    { pair: "NZD/USD", value: "0.5921", change: "-0.09%", up: false },
  ];
  // Duplicate for seamless scroll; use set prefix to distinguish keys
  const doubled = [
    ...tickers.map((t) => ({ ...t, id: `a-${t.pair}` })),
    ...tickers.map((t) => ({ ...t, id: `b-${t.pair}` })),
  ];
  return (
    <div className="bg-surface border-y border-border overflow-hidden py-2">
      <div
        className="flex gap-8 animate-ticker"
        style={{ width: "max-content" }}
      >
        {doubled.map((t) => (
          <div key={t.id} className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-xs font-semibold text-foreground/80">
              {t.pair}
            </span>
            <span className="text-xs text-foreground/60">{t.value}</span>
            <span
              className={`text-xs font-bold ${t.up ? "text-neon-green" : "text-red-400"}`}
            >
              {t.change}
            </span>
            <span className="text-border">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Signals", href: "#signals" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Results", href: "#results" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-card"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-neon-green/20 border border-neon-green/40 flex items-center justify-center glow-green-sm">
            <TrendingUp className="w-4 h-4 text-neon-green" />
          </div>
          <span className="font-extrabold text-lg text-foreground tracking-tight">
            Binary<span className="text-neon-green">Pulse</span>
          </span>
        </div>

        <nav
          className="hidden lg:flex items-center gap-6"
          data-ocid="nav.panel"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid="nav.link"
              className="text-sm text-muted-foreground hover:text-neon-green transition-colors duration-200 font-medium"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid="nav.primary_button"
          className="hidden lg:flex items-center gap-2 px-5 py-2 rounded-full bg-neon-green text-background font-bold text-sm hover:scale-105 hover:shadow-neon-green transition-all duration-200"
        >
          <Send className="w-3.5 h-3.5" />
          Join Signals Now
        </a>

        <button
          type="button"
          className="lg:hidden text-foreground p-2"
          onClick={() => setMobileOpen((v) => !v)}
          data-ocid="nav.toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 border-b border-border px-4 pb-4"
          >
            <nav className="flex flex-col gap-3 pt-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-muted-foreground hover:text-neon-green transition-colors py-1 font-medium"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-neon-green text-background font-bold text-sm mt-2"
              >
                <Send className="w-3.5 h-3.5" />
                Join Signals Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="signals"
      className="relative min-h-screen flex flex-col justify-center gradient-bg pt-16 overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-neon-green/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-neon-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-neon-green/10 text-neon-green border-neon-green/30 text-xs px-3 py-1">
              <Zap className="w-3 h-3 mr-1 inline" />
              Live Signals Active
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-foreground leading-tight mb-6 text-glow-green"
          >
            Free Binary Trading
            <br />
            <span className="text-neon-green">Signals & Market Analysis</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Join our Telegram channel to receive accurate binary options signals
            and trading strategies. Real-time alerts, expert analysis, and
            community support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.primary_button"
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-neon-green text-background font-bold text-base hover:scale-105 animate-pulse-glow transition-all duration-300"
            >
              <Send className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Join Telegram Channel
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#features"
              data-ocid="hero.secondary_button"
              className="flex items-center gap-2 px-8 py-4 rounded-full border border-border text-foreground font-semibold text-base hover:border-neon-green/50 hover:text-neon-green transition-all duration-300"
            >
              <BarChart2 className="w-4 h-4" />
              View Features
            </a>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="animate-float"
          >
            <CandlestickChart />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col gap-4"
          >
            {[
              {
                label: "Win Rate",
                value: "85%",
                icon: Target,
                color: "text-neon-green",
                bg: "bg-neon-green/10 border-neon-green/20",
              },
              {
                label: "Active Members",
                value: "500+",
                icon: Users,
                color: "text-neon-blue",
                bg: "bg-neon-blue/10 border-neon-blue/20",
              },
              {
                label: "Daily Signals",
                value: "5–10",
                icon: Zap,
                color: "text-neon-green",
                bg: "bg-neon-green/10 border-neon-green/20",
              },
              {
                label: "Trading Pairs",
                value: "20+",
                icon: TrendingUp,
                color: "text-neon-blue",
                bg: "bg-neon-blue/10 border-neon-blue/20",
              },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex items-center gap-4 p-4 rounded-xl border ${stat.bg} glass-card`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div
                  className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center flex-shrink-0`}
                >
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <div className={`text-2xl font-extrabold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <TickerBar />
    </section>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Daily Binary Signals",
      desc: "Receive 5–10 high-confidence binary options signals every trading day, covering major forex pairs, crypto, and commodities.",
      color: "text-neon-green",
      bg: "bg-neon-green/10 border-neon-green/20",
    },
    {
      icon: Target,
      title: "High Accuracy Trades",
      desc: "Our signals are based on deep technical analysis, achieving an average 85% win rate over 12 months of tracked performance.",
      color: "text-neon-blue",
      bg: "bg-neon-blue/10 border-neon-blue/20",
    },
    {
      icon: Shield,
      title: "Risk Management",
      desc: "Every signal includes recommended trade size, maximum risk percentage, and clear guidance to protect your account balance.",
      color: "text-neon-green",
      bg: "bg-neon-green/10 border-neon-green/20",
    },
    {
      icon: BookOpen,
      title: "Beginner Friendly",
      desc: "Simple, clear signal format with step-by-step instructions. No prior trading experience needed to start profiting.",
      color: "text-neon-blue",
      bg: "bg-neon-blue/10 border-neon-blue/20",
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge className="mb-3 bg-neon-blue/10 text-neon-blue border-neon-blue/30 text-xs">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Everything You Need to
            <span className="text-neon-green"> Win</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Professional-grade signals and tools delivered directly to your
            Telegram.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              data-ocid={`features.item.${idx + 1}`}
              className={`group p-6 rounded-2xl border ${f.bg} glass-card hover:scale-[1.03] transition-all duration-300 hover:shadow-neon-green-sm cursor-default`}
            >
              <div
                className={`w-12 h-12 rounded-xl ${f.bg} flex items-center justify-center mb-4 border group-hover:scale-110 transition-transform`}
              >
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="font-bold text-foreground text-base uppercase tracking-wide mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Join Our Telegram",
      desc: "Click the button below and join our free Telegram channel instantly. No registration required.",
      icon: Send,
    },
    {
      step: "02",
      title: "Receive Daily Signals",
      desc: "Get 5–10 signals per day with entry point, direction (CALL/PUT), expiry time, and confidence rating.",
      icon: Zap,
    },
    {
      step: "03",
      title: "Execute & Grow",
      desc: "Open your broker, enter the trade exactly as signaled, and watch your account balance grow consistently.",
      icon: TrendingUp,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 gradient-bg relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-neon-green/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge className="mb-3 bg-neon-green/10 text-neon-green border-neon-green/30 text-xs">
            Simple Process
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            How It <span className="text-neon-green">Works</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {steps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              data-ocid={`how_it_works.item.${idx + 1}`}
              className="relative flex flex-col items-center text-center p-8 rounded-2xl glass-card border border-border group hover:border-neon-green/40 transition-all duration-300"
            >
              <div className="text-6xl font-extrabold text-neon-green/10 absolute top-4 right-6 leading-none select-none group-hover:text-neon-green/20 transition-colors">
                {s.step}
              </div>
              <div className="w-14 h-14 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center mb-5 group-hover:glow-green-sm transition-all">
                <s.icon className="w-7 h-7 text-neon-green" />
              </div>
              <h3 className="font-bold text-foreground text-lg uppercase tracking-wide mb-3">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="how_it_works.primary_button"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-neon-green text-background font-bold text-base hover:scale-105 hover:shadow-neon-green transition-all duration-300"
          >
            <Send className="w-5 h-5" />
            Join Our Community
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Results / Performance ────────────────────────────────────────────────────
function ResultsSection() {
  const signals = [
    {
      pair: "EUR/USD",
      direction: "CALL",
      entry: "1.0920",
      time: "15 min",
      status: "WIN",
      payout: "+87%",
    },
    {
      pair: "GBP/USD",
      direction: "PUT",
      entry: "1.2740",
      time: "5 min",
      status: "WIN",
      payout: "+92%",
    },
    {
      pair: "BTC/USD",
      direction: "CALL",
      entry: "67,200",
      time: "30 min",
      status: "WIN",
      payout: "+85%",
    },
    {
      pair: "XAU/USD",
      direction: "PUT",
      entry: "2,340",
      time: "15 min",
      status: "WIN",
      payout: "+88%",
    },
    {
      pair: "USD/JPY",
      direction: "CALL",
      entry: "149.50",
      time: "5 min",
      status: "WIN",
      payout: "+91%",
    },
    {
      pair: "ETH/USD",
      direction: "PUT",
      entry: "3,490",
      time: "30 min",
      status: "LOSS",
      payout: "-100%",
    },
  ];

  const stats = [
    {
      value: "85%",
      label: "Average Win Rate",
      colorClass: "text-neon-green",
      hoverBorder: "hover:border-neon-green/40",
    },
    {
      value: "500+",
      label: "Active Members",
      colorClass: "text-neon-blue",
      hoverBorder: "hover:border-neon-blue/40",
    },
    {
      value: "10/day",
      label: "Daily Signals",
      colorClass: "text-neon-green",
      hoverBorder: "hover:border-neon-green/40",
    },
  ];

  return (
    <section id="results" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge className="mb-3 bg-neon-green/10 text-neon-green border-neon-green/30 text-xs">
            Track Record
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            Signal Performance <span className="text-neon-green">Overview</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              data-ocid={`stats.item.${idx + 1}`}
              className={`p-8 rounded-2xl glass-card border border-border text-center group ${stat.hoverBorder} transition-all duration-300`}
            >
              <div
                className={`text-5xl font-extrabold ${stat.colorClass} mb-2`}
              >
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl border border-border overflow-hidden mb-10"
          data-ocid="signals.table"
        >
          <div className="px-6 py-4 border-b border-border flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-neon-green" />
            <span className="font-bold text-foreground text-sm uppercase tracking-wide">
              Recent Signal Results
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Pair",
                    "Direction",
                    "Entry",
                    "Expiry",
                    "Payout",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-widest"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {signals.map((s, idx) => (
                  <tr
                    key={s.pair}
                    data-ocid={`signals.row.${idx + 1}`}
                    className="border-b border-border/50 hover:bg-surface transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      {s.pair}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        className={`text-xs font-bold ${
                          s.direction === "CALL"
                            ? "bg-neon-green/20 text-neon-green border-neon-green/30"
                            : "bg-neon-blue/20 text-neon-blue border-neon-blue/30"
                        }`}
                      >
                        {s.direction}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground font-mono">
                      {s.entry}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {s.time}
                    </td>
                    <td
                      className={`px-6 py-4 text-sm font-bold ${s.payout.startsWith("+") ? "text-neon-green" : "text-red-400"}`}
                    >
                      {s.payout}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        className={`text-xs font-bold ${
                          s.status === "WIN"
                            ? "bg-neon-green/20 text-neon-green border-neon-green/30"
                            : "bg-red-400/20 text-red-400 border-red-400/30"
                        }`}
                      >
                        {s.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: n * 0.1 }}
              data-ocid={`trade_results.item.${n}`}
              className="glass-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center gap-3 min-h-[180px] hover:border-neon-green/40 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-neon-green/10 border border-neon-green/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-neon-green" />
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-foreground">
                  Trade Result #{n}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Screenshot from member
                </div>
                <Badge className="mt-2 bg-neon-green/20 text-neon-green border-neon-green/30 text-xs">
                  +87% WIN
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="py-24 gradient-bg">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Badge className="mb-4 bg-neon-blue/10 text-neon-blue border-neon-blue/30 text-xs">
            About Us
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground mb-6">
            Our <span className="text-neon-green">Community</span>
          </h2>
          <div className="glass-card rounded-2xl border border-border p-8 md:p-12 text-left">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-neon-green" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Who We Are
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  BinaryPulse is a community of passionate traders dedicated to
                  sharing high-quality binary options signals and trading
                  knowledge. Founded in 2021, our community has grown to over
                  500 active members who benefit from our daily market analysis
                  and precise trading signals.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our team of experienced traders analyzes the market every day
                  using a combination of technical indicators, price action
                  patterns, and fundamental analysis to identify
                  high-probability trade setups. We share everything
                  transparently, including our losses, because honest tracking
                  builds real trust.
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {[
                    "Technical Analysis",
                    "Price Action",
                    "Risk Management",
                    "Forex Signals",
                    "Crypto Signals",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-neon-green/10 text-neon-green border border-neon-green/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Marcus T.",
      initials: "MT",
      role: "Forex Trader, 2 years",
      quote:
        "I've been trading binary options for 2 years and BinaryPulse signals are the most consistent I've ever used. The 85% win rate is real — I've tracked it myself over 3 months.",
      stars: 5,
    },
    {
      name: "Sophie R.",
      initials: "SR",
      role: "Beginner Trader",
      quote:
        "As a complete beginner, I was nervous about binary options. This community made it so simple — I just copy the signals exactly and I'm already profitable in my first month!",
      stars: 5,
    },
    {
      name: "James K.",
      initials: "JK",
      role: "Part-time Trader",
      quote:
        "The risk management guidance alone is worth joining. They don't just give you signals — they teach you HOW to trade responsibly. My account is up 40% in 2 months.",
      stars: 5,
    },
  ];

  const starNums = [1, 2, 3, 4, 5];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Badge className="mb-3 bg-neon-green/10 text-neon-green border-neon-green/30 text-xs">
            Community Love
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-foreground">
            What Our <span className="text-neon-green">Members Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              data-ocid={`testimonials.item.${idx + 1}`}
              className="glass-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-neon-green/30 transition-all duration-300"
            >
              <div className="flex gap-1">
                {starNums.slice(0, t.stars).map((n) => (
                  <Star
                    key={n}
                    className="w-4 h-4 fill-neon-green text-neon-green"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <div className="w-10 h-10 rounded-full bg-neon-green/20 border border-neon-green/30 flex items-center justify-center text-neon-green font-bold text-sm">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-foreground">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-24 gradient-bg">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center p-12 md:p-16 rounded-3xl glass-card border border-neon-green/30 glow-green relative overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-neon-green/5 blur-3xl" />
          </div>

          <Badge className="mb-4 bg-neon-green/10 text-neon-green border-neon-green/30 text-xs relative z-10">
            <Zap className="w-3 h-3 mr-1 inline" />
            Free to Join
          </Badge>
          <h2 className="relative z-10 text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-foreground mb-4">
            Start Receiving Winning
            <br />
            <span className="text-neon-green text-glow-green">
              Signals Today
            </span>
          </h2>
          <p className="relative z-10 text-muted-foreground mb-8 max-w-lg mx-auto">
            Join 500+ traders already profiting from our daily binary options
            signals. 100% free. No credit card required.
          </p>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="cta.primary_button"
            className="relative z-10 inline-flex items-center gap-3 px-10 py-5 rounded-full bg-neon-green text-background font-bold text-lg hover:scale-105 animate-pulse-glow transition-all duration-300"
          >
            <Send className="w-5 h-5" />
            Join Telegram Now
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-neon-green/20 border border-neon-green/40 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-neon-green" />
              </div>
              <span className="font-extrabold text-lg text-foreground">
                Binary<span className="text-neon-green">Pulse</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free binary options trading signals delivered daily to our
              Telegram community.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                "Signals",
                "Features",
                "How It Works",
                "Results",
                "About",
                "Testimonials",
              ].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/ /g, "-")}`}
                    className="text-sm text-muted-foreground hover:text-neon-green transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-foreground mb-4">
              Join Community
            </h4>
            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neon-green text-background font-bold text-sm hover:scale-105 hover:shadow-neon-green-sm transition-all duration-300 mb-4"
            >
              <Send className="w-4 h-4" />
              Join Telegram
            </a>
            <p className="text-xs text-muted-foreground">
              500+ active members already trading with our signals.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-6 mb-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground/70">RISK DISCLAIMER:</strong>{" "}
            Trading binary options involves significant risk of loss and may not
            be suitable for all investors. We are not financial advisors and do
            not guarantee profits. Past performance is not indicative of future
            results. Trade at your own risk. Only trade with capital you can
            afford to lose.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} BinaryPulse. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating Telegram Button ─────────────────────────────────────────────────
function FloatingTelegramButton() {
  return (
    <a
      href={TELEGRAM_LINK}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid="floating.primary_button"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-neon-green text-background font-bold text-sm shadow-neon-green hover:scale-110 animate-pulse-glow transition-all duration-300"
    >
      <Send className="w-4 h-4" />
      <span className="hidden sm:inline">Join Telegram</span>
    </a>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ResultsSection />
        <AboutSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <FloatingTelegramButton />
    </div>
  );
}
