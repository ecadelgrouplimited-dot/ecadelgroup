import Image from "next/image";
import { WifiOff } from "lucide-react";
import type { Platform } from "@/lib/platforms";

/** Drawn illustrations of the group's products. The figures in them are samples. */

function SafeRoadMockup() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 text-center text-[10px] text-platinum/75 font-mono">SafeRoad — National Intelligence Dashboard</div>
      </div>
      <div className="relative h-48 bg-obsidian overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-10">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="var(--gold)" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`v${i}`} x1={`${i * 7.14}%`} y1="0" x2={`${i * 7.14}%`} y2="100%" stroke="var(--gold)" strokeWidth="0.5" />
          ))}
        </svg>
        <svg className="absolute inset-0 w-full h-full">
          <path d="M 30 140 Q 100 60 200 90 Q 280 110 350 40" stroke="var(--gold)" strokeWidth="1.5" fill="none" opacity="0.7" strokeDasharray="4 2" />
          <path d="M 60 160 Q 140 100 250 130 Q 300 145 380 120" stroke="var(--gold-light)" strokeWidth="1" fill="none" opacity="0.4" />
          <circle cx="200" cy="90" r="5" fill="var(--gold)" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="120" cy="75" r="3" fill="#FF5555" opacity="0.8">
            <animate attributeName="r" values="3;6;3" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="280" cy="110" r="3" fill="var(--gold-light)" opacity="0.8" />
          <circle cx="350" cy="40" r="4" fill="var(--gold)" opacity="0.9" />
        </svg>
        <div className="absolute top-3 right-3 bg-graphite/90 border border-white/10 px-2 py-1 text-[9px] text-platinum/75 font-mono">Kampala Region</div>
      </div>
      <div className="grid grid-cols-4 divide-x divide-white/5 border-t border-white/5">
        {[
          { label: "Active Vehicles", value: "1,247", color: "var(--gold)" },
          { label: "Incidents", value: "3", color: "#FF5555" },
          { label: "Avg Score", value: "84.2", color: "var(--gold-light)" },
          { label: "SOS Active", value: "0", color: "var(--cream)" },
        ].map((s) => (
          <div key={s.label} className="px-3 py-3">
            <div className="font-mono text-base font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-platinum/75 text-[9px] uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SBB ─────────────────────────────────────────────────────────────────────


function SBBMockup() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center justify-between px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-emerald-deep flex items-center justify-center">
            <span className="text-[7px] font-bold text-obsidian font-mono">SBB</span>
          </div>
          <span className="text-[10px] text-platinum/75 font-mono">Smart Business Book — Dashboard</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-deep animate-pulse" />
          <span className="text-[9px] text-emerald-glow font-mono">LIVE</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3 border-b border-white/5">
        {[
          { label: "Cash & Mobile Money", value: "UGX 4,820,000", change: "+12.4%", up: true },
          { label: "Outstanding Invoices", value: "UGX 1,340,000", change: "3 overdue", up: false },
          { label: "Net This Month", value: "UGX 2,105,000", change: "+8.1%", up: true },
        ].map((card) => (
          <div key={card.label} className="bg-obsidian/60 p-2.5 border border-white/5">
            <div className="text-platinum/75 text-[8px] uppercase tracking-wider mb-1">{card.label}</div>
            <div className="font-mono text-[11px] font-bold text-softwhite leading-none">{card.value}</div>
            <div className={`text-[9px] mt-1 ${card.up ? "text-emerald-glow" : "text-[rgb(var(--c-alert))]"}`}>{card.change}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 h-[calc(100%-7.5rem)]">
        <div className="col-span-3 border-r border-white/5 overflow-hidden">
          <div className="px-3 py-2 border-b border-white/5">
            <span className="text-[9px] tracking-[0.2em] uppercase text-platinum/75 font-display">Recent Transactions</span>
          </div>
          {[
            { label: "MTN Mobile Money", amount: "+580,000", time: "09:14", type: "in" },
            { label: "Supplier — Office Supplies", amount: "-142,000", time: "08:52", type: "out" },
            { label: "Invoice #INV-0091 Paid", amount: "+920,000", time: "08:31", type: "in" },
            { label: "Airtel Money Transfer", amount: "+210,000", time: "07:55", type: "in" },
          ].map((tx, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2 border-b border-white/3 hover:bg-white/2">
              <div>
                <div className="text-[10px] text-softwhite/80">{tx.label}</div>
                <div className="text-[8px] text-platinum/75 font-mono">{tx.time}</div>
              </div>
              <span className={`font-mono text-[10px] font-semibold ${tx.type === "in" ? "text-emerald-glow" : "text-[rgb(var(--c-alert))]"}`}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
        <div className="col-span-2 flex flex-col">
          <div className="px-3 py-2 border-b border-white/5">
            <span className="text-[9px] tracking-[0.2em] uppercase text-platinum/75 font-display">Kiongozi AI</span>
          </div>
          <div className="flex-1 p-2.5 space-y-2 overflow-hidden">
            <div className="bg-white/5 rounded-sm px-2.5 py-2">
              <p className="text-[9px] text-platinum/75 leading-relaxed">Your cash runway is <span className="text-emerald-glow">47 days</span>. Invoice INV-0088 is 12 days overdue — want me to send a WhatsApp reminder?</p>
            </div>
            <div className="bg-emerald-deep/10 border border-emerald-deep/20 rounded-sm px-2.5 py-2 ml-3">
              <p className="text-[9px] text-softwhite/70 leading-relaxed">Yes, send the reminder and flag the top 3 overdue customers.</p>
            </div>
            <div className="bg-white/5 rounded-sm px-2.5 py-2">
              <p className="text-[9px] text-platinum/75 leading-relaxed">Done. 3 reminders sent. <span className="text-emerald-glow">Nakato Ltd</span> owes the most: UGX 840,000.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAME AI ─────────────────────────────────────────────────────────────────


function PAMEMockup() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 text-center text-[10px] text-platinum/75 font-mono">PAME AI — Brain Graph</div>
      </div>
      <div className="relative h-48 bg-obsidian overflow-hidden flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full">
          {/* Brain graph edges */}
          {[
            ["200,96","120,50"],["200,96","280,50"],["200,96","100,140"],
            ["200,96","300,140"],["200,96","200,160"],
            ["120,50","60,30"],["120,50","80,90"],
            ["280,50","340,30"],["280,50","320,90"],
            ["100,140","50,160"],["300,140","360,155"],
          ].map(([from, to], i) => {
            const [x1, y1] = from.split(",").map(Number);
            const [x2, y2] = to.split(",").map(Number);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--gold)" strokeWidth="1" opacity="0.35" />;
          })}
          {/* Central core */}
          <circle cx="200" cy="96" r="18" fill="var(--gold)" fillOpacity="0.2" stroke="var(--gold)" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="200" cy="96" r="10" fill="var(--gold)" fillOpacity="0.5" />
          <circle cx="200" cy="96" r="22" fill="none" stroke="var(--gold)" strokeOpacity="0.2" strokeWidth="1">
            <animate attributeName="r" values="18;26;18" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
          </circle>
          {/* Memory nodes */}
          {[
            {cx:120,cy:50,r:8,label:"Work"},
            {cx:280,cy:50,r:8,label:"Projects"},
            {cx:100,cy:140,r:7,label:"Ideas"},
            {cx:300,cy:140,r:7,label:"Context"},
            {cx:200,cy:160,r:7,label:"Goals"},
            {cx:60,cy:30,r:5,label:""},
            {cx:340,cy:30,r:5,label:""},
            {cx:80,cy:90,r:5,label:""},
            {cx:320,cy:90,r:5,label:""},
            {cx:50,cy:160,r:4,label:""},
            {cx:360,cy:155,r:4,label:""},
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.cx} cy={n.cy} r={n.r} fill="var(--gold-light)" fillOpacity="0.25" stroke="var(--gold-light)" strokeOpacity="0.5" strokeWidth="1" />
              {n.label && (
                <text x={n.cx} y={n.cy - n.r - 3} textAnchor="middle" fill="var(--gold-light)" fontSize="7" fontFamily="monospace" opacity="0.7">{n.label}</text>
              )}
            </g>
          ))}
        </svg>
        <div className="absolute top-3 right-3 bg-graphite/90 border border-white/10 px-2 py-1 text-[9px] text-platinum/75 font-mono">BRAIN GRAPH</div>
        <div className="absolute bottom-3 left-3 text-[9px] text-emerald-glow font-mono">247 memory nodes · 1,432 connections</div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
        {[
          { label: "Memory Nodes", value: "247", color: "var(--gold)" },
          { label: "Active Agents", value: "4", color: "var(--gold-light)" },
          { label: "Context Depth", value: "∞", color: "var(--cream)" },
        ].map((s) => (
          <div key={s.label} className="px-3 py-3">
            <div className="font-mono text-base font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-platinum/75 text-[9px] uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Hapa ─────────────────────────────────────────────────────────────────────


function HapaMockup() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 text-center text-[10px] text-platinum/75 font-mono">Hapa — Kampala City Intelligence</div>
      </div>
      <div className="relative h-48 bg-obsidian overflow-hidden">
        {/* City grid map */}
        <svg className="absolute inset-0 w-full h-full opacity-15">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={`${i * 14}%`} x2="100%" y2={`${i * 14}%`} stroke="var(--gold)" strokeWidth="0.8" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={`${i * 9}%`} y1="0" x2={`${i * 9}%`} y2="100%" stroke="var(--gold)" strokeWidth="0.8" />
          ))}
        </svg>
        {/* Location pins */}
        <svg className="absolute inset-0 w-full h-full">
          {[
            { cx: 180, cy: 80, r: 16, label: "Nakasero", color: "var(--gold)" },
            { cx: 280, cy: 60, r: 12, label: "Kololo", color: "var(--gold-light)" },
            { cx: 120, cy: 120, r: 10, label: "Kabalagala", color: "var(--gold-light)" },
            { cx: 320, cy: 130, r: 10, label: "Ntinda", color: "var(--gold)" },
            { cx: 220, cy: 140, r: 8, label: "", color: "var(--gold)" },
            { cx: 80, cy: 65, r: 6, label: "", color: "var(--gold-light)" },
            { cx: 360, cy: 85, r: 6, label: "", color: "var(--gold-light)" },
          ].map((pin, i) => (
            <g key={i}>
              <circle cx={pin.cx} cy={pin.cy} r={pin.r} fill={pin.color} fillOpacity="0.15" stroke={pin.color} strokeOpacity="0.5" strokeWidth="1" />
              <circle cx={pin.cx} cy={pin.cy} r={pin.r * 0.35} fill={pin.color} opacity="0.8" />
              {pin.label && (
                <text x={pin.cx} y={pin.cy - pin.r - 3} textAnchor="middle" fill={pin.color} fontSize="7" fontFamily="monospace" opacity="0.8">{pin.label}</text>
              )}
            </g>
          ))}
          {/* Active pulse on main pin */}
          <circle cx="180" cy="80" r="20" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.3">
            <animate attributeName="r" values="16;28;16" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
          </circle>
        </svg>
        <div className="absolute top-3 right-3 bg-graphite/90 border border-white/10 px-2 py-1 text-[9px] text-platinum/75 font-mono">KAMPALA</div>
        <div className="absolute bottom-3 left-3 text-[9px] text-emerald-glow font-mono">348 active spots · 12 creators nearby</div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
        {[
          { label: "Active Spots", value: "348", color: "var(--gold)" },
          { label: "Creators", value: "47", color: "var(--gold-light)" },
          { label: "City", value: "KLA", color: "var(--cream)" },
        ].map((s) => (
          <div key={s.label} className="px-3 py-3">
            <div className="font-mono text-base font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-platinum/75 text-[9px] uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PROSEQ ──────────────────────────────────────────────────────────────────


function ProseqMockup() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 text-center text-[10px] text-platinum/75 font-mono">PROSEQ — Consequence Intelligence Platform</div>
      </div>
      <div className="relative h-48 bg-obsidian overflow-hidden">
        <svg className="absolute inset-0 w-full h-full">
          {[["200,96","110,40"],["200,96","300,40"],["200,96","110,152"],["200,96","300,152"],["110,40","50,80"],["300,40","360,80"],["110,152","60,170"],["300,152","350,170"]].map(([from,to],i)=>{
            const [x1,y1]=from.split(",").map(Number); const [x2,y2]=to.split(",").map(Number);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--steel)" strokeWidth="1.5" opacity="0.8" />;
          })}
          {[{cx:200,cy:96,r:16,fill:"var(--gold)"},{cx:110,cy:40,r:9,fill:"var(--steel)"},{cx:300,cy:40,r:9,fill:"var(--steel)"},{cx:110,cy:152,r:9,fill:"var(--steel)"},{cx:300,cy:152,r:9,fill:"var(--steel)"},{cx:50,cy:80,r:6,fill:"var(--carbon)"},{cx:360,cy:80,r:6,fill:"var(--carbon)"},{cx:60,cy:170,r:6,fill:"#FF5555"},{cx:350,cy:170,r:6,fill:"var(--carbon)"}].map((n,i)=>(
            <g key={i}><circle cx={n.cx} cy={n.cy} r={n.r+4} fill={n.fill} opacity="0.15"/><circle cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} stroke="rgb(var(--c-line) / 0.1)" strokeWidth="1"/></g>
          ))}
          <circle cx="60" cy="170" r="12" fill="none" stroke="#FF5555" strokeWidth="1" opacity="0.5">
            <animate attributeName="r" values="6;16;6" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
        </svg>
        <div className="absolute top-3 right-3 bg-graphite/90 border border-white/10 px-2 py-1 text-[9px] text-platinum/75 font-mono">CONSEQUENCE MAP — ACTIVE</div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[9px] text-[rgb(var(--c-alert))] font-mono">RISK ALERT — Node 7</span>
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-white/5 border-t border-white/5">
        {[{label:"Monte Carlo Runs",value:"300"},{label:"Domain Agents",value:"10"},{label:"Calibration",value:"74/100"}].map((s)=>(
          <div key={s.label} className="px-3 py-3">
            <div className="font-mono text-base font-bold text-emerald-glow">{s.value}</div>
            <div className="text-platinum/75 text-[9px] uppercase tracking-wide mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Kazi OS ─────────────────────────────────────────────────────────────────


const KAZI_APPS = [
  { name: "Docs",   color: "#2F6FDB" },
  { name: "Sheets", color: "#1F9D55" },
  { name: "Slides", color: "#E2553B" },
  { name: "PDF",    color: "#D64545" },
  { name: "Notes",  color: "#E0A526" },
  { name: "Forms",  color: "#7B5BD6" },
  { name: "Draw",   color: "#D9468F" },
  { name: "Mail",   color: "#3B82C4" },
];

function KaziOSMockup() {
  return (
    <div className="relative w-full rounded-[18px] overflow-hidden bg-carbon border border-white/5"
      style={{ boxShadow: "0 20px 60px rgb(var(--c-shadow) / 0.5)" }}>
      <div className="flex items-center gap-2 px-4 py-3 bg-graphite border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 flex justify-center">
          <span className="px-3 py-0.5 rounded-sm bg-obsidian/70 border border-white/5 text-[10px] text-platinum/75 font-mono">
            kazios.app
          </span>
        </div>
        <span className="flex items-center gap-1 text-[9px] text-emerald-glow font-mono">
          <WifiOff size={10} /> OFFLINE-READY
        </span>
      </div>

      <div className="relative aspect-[4/3] bg-white overflow-hidden">
        <Image
          src="/assets/projects/kazios-home.webp"
          alt="Kazi OS homepage — the free office suite that works offline, with a live Docs editor demo"
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover object-top"
        />
        {/* fade into the app strip */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-carbon/90 to-transparent" />
      </div>

      {/* the eight apps */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-px bg-white/5 border-t border-white/5">
        {KAZI_APPS.map((a) => (
          <div key={a.name} className="bg-carbon px-2 py-2.5 flex items-center justify-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: a.color }} />
            <span className="text-[10px] text-platinum/75 font-mono">{a.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const drawings = { saferoad: SafeRoadMockup, sbb: SBBMockup, pame: PAMEMockup, hapa: HapaMockup, proseq: ProseqMockup, kazi: KaziOSMockup };

export default function PlatformVisual({ visual }: { visual: NonNullable<Platform["visual"]> }) {
  if (visual === "akili") return null;
  const Drawing = drawings[visual];
  if (visual === "kazi") return <Drawing />;
  return (
    <figure>
      <div aria-hidden="true"><Drawing /></div>
      <figcaption className="mt-3 text-sm text-platinum/75">Illustration with sample figures</figcaption>
    </figure>
  );
}
