"use client";

import { useState } from "react";
import { ArrowUpRight, Download, Ellipsis, TrendingDown, TrendingUp } from "lucide-react";

const ranges = ["7 Days", "30 Days", "90 Days"] as const;

const metrics = [
  {
    title: "Total Trades",
    value: "142",
    note: "+12 this week",
    valueClass: "text-[#24324B]",
    noteClass: "text-[#22C55E]",
  },
  {
    title: "Win Rate",
    value: "68%",
    note: "96 winning trades",
    valueClass: "text-[#16A34A]",
    noteClass: "text-[#9AA8BE]",
  },
  {
    title: "Avg. Return",
    value: "+3.2%",
    note: "Per trade",
    valueClass: "text-primary",
    noteClass: "text-[#9AA8BE]",
  },
  {
    title: "Max Drawdown",
    value: "-4.8%",
    note: "Within limits",
    valueClass: "text-[#EF4444]",
    noteClass: "text-[#9AA8BE]",
  },
];

const chartValues = [116000, 78000, 66000, 59000, 68000, 47000, 43000, 31000, 31000, 43000, 36000, 34000, 37000, 45000, 56000, 52000, 61000, 57000, 70000, 61000, 76000, 66000, 77000, 69000, 61000, 70000, 64000, 56000, 59000, 58000, 67000, 61000, 61000, 92000, 77000, 116000, 127000, 116000];

const tradeHistory = [
  { date: "2026-01-23", instrument: "APL", type: "Buy", qty: 50, price: "$182.36", pnl: "$186.50", pnlPct: "+2.09%", open: false, positive: true },
  { date: "2026-01-23", instrument: "TSLA", type: "Buy", qty: 38, price: "$182.36", pnl: "$186.50", pnlPct: "+2.09%", open: true, positive: true },
  { date: "2026-01-23", instrument: "NVDA", type: "Buy", qty: 110, price: "$182.36", pnl: "$186.50", pnlPct: "+2.09%", open: true, positive: true },
  { date: "2026-01-23", instrument: "MSFT", type: "Sell", qty: 23, price: "$182.36", pnl: "$103.75", pnlPct: "-1.01%", open: false, positive: false },
  { date: "2026-01-23", instrument: "GOOGL", type: "Buy", qty: 6, price: "$182.36", pnl: "$103.75", pnlPct: "-1.01%", open: true, positive: false },
  { date: "2026-01-23", instrument: "NVDA", type: "Buy", qty: 56, price: "$182.36", pnl: "$186.50", pnlPct: "+2.09%", open: false, positive: true },
  { date: "2026-01-23", instrument: "NVDA", type: "Buy", qty: 45, price: "$182.36", pnl: "$186.50", pnlPct: "+2.09%", open: false, positive: true },
];

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[22px] border border-[#E1E7EF] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}>
      {children}
    </section>
  );
}

function ProfitLossChart() {
  const width = 920;
  const height = 310;
  const max = 140000;
  const min = 0;
  const xStep = width / (chartValues.length - 1);
  const yLabels = [0, 35000, 70000, 105000, 140000];
  const xLabels = ["Jan 16", "Jan 17", "Jan 18", "Jan 19", "Jan 20", "Jan 21", "Jan 22", "Jan 23"];

  const points = chartValues
    .map((value, index) => {
      const x = index * xStep;
      const y = height - ((value - min) / (max - min)) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="px-8 pb-8 pt-6">
      <div className="mb-1 text-[15px] font-semibold text-[#2C3A53]">Profit &amp; Loss</div>
      <p className="mb-6 text-sm text-[#7D8DA5]">Portfolio value over time</p>

      <div className="flex gap-5">
        <div className="flex h-[310px] flex-col justify-between pb-7 text-xs text-[#8A99AF]">
          {yLabels.slice().reverse().map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="flex-1">
          <div className="relative h-[310px] border-b border-l border-[#C8D1DE]">
            {yLabels.slice(1).map((label) => {
              const top = height - ((label - min) / (max - min)) * height;
              return (
                <div
                  key={label}
                  className="absolute left-0 right-0 border-t border-dashed border-[#D8E0EB]"
                  style={{ top }}
                />
              );
            })}

            {xLabels.map((_, index) => {
              const left = (index / (xLabels.length - 1)) * width;
              return (
                <div
                  key={index}
                  className="absolute top-0 bottom-0 border-l border-dashed border-[#E3E8F0]"
                  style={{ left }}
                />
              );
            })}

            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="absolute inset-0 h-full w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <polyline
                fill="none"
                stroke="#4E7CF3"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-8 text-center text-xs text-[#8A99AF]">
            {xLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PerformanceDonut() {
  const winRate = 68;
  const circumference = 2 * Math.PI * 70;
  const winStroke = (winRate / 100) * circumference;
  const lossStroke = circumference - winStroke;

  return (
    <div className="flex flex-col items-center px-6 py-8">
      <svg width="190" height="190" viewBox="0 0 190 190" className="mb-5">
        <g transform="translate(95,95) rotate(-130)">
          <circle cx="0" cy="0" r="70" fill="none" stroke="#EEF2F8" strokeWidth="18" />
          <circle
            cx="0"
            cy="0"
            r="70"
            fill="none"
            stroke="#16C084"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={`${winStroke} ${circumference}`}
          />
          <circle
            cx="0"
            cy="0"
            r="70"
            fill="none"
            stroke="#F24848"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={`${lossStroke - 14} ${circumference}`}
            strokeDashoffset={-winStroke - 12}
          />
        </g>
      </svg>

      <div className="w-full space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-[#5E6F87]">
            <span className="h-3 w-3 rounded-full bg-[#16C084]" />
            Winning Trades
          </div>
          <span className="font-semibold text-[#24324B]">68%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-[#5E6F87]">
            <span className="h-3 w-3 rounded-full bg-[#F24848]" />
            Losing Trades
          </div>
          <span className="font-semibold text-[#24324B]">32%</span>
        </div>
      </div>

      <div className="mt-6 w-full border-t border-[#E8EDF4] pt-5">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-[#6A7A91]">Avg. Win</span>
          <span className="font-semibold text-[#16A34A]">+$642.30</span>
        </div>
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-[#6A7A91]">Avg. Loss</span>
          <span className="font-semibold text-[#EF4444]">-$284.50</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#6A7A91]">Risk/Reward</span>
          <span className="font-semibold text-primary">2.26</span>
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [activeRange, setActiveRange] = useState<(typeof ranges)[number]>("7 Days");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          {ranges.map((range) => {
            const isActive = range === activeRange;
            return (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={`rounded-xl px-5 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "border border-[#E4EAF2] bg-white text-[#6F7E95] hover:bg-[#F8FAFD]"
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>

        <button className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition hover:bg-primary-hover">
          <Download size={16} />
          Export Report
        </button>
      </div>

      <div className="grid gap-5 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <div className="px-6 py-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[15px] font-medium text-[#5C6C83]">{metric.title}</span>
                <Ellipsis size={18} className="text-[#AAB5C5]" />
              </div>
              <div className={`mb-2 text-[26px] font-semibold ${metric.valueClass}`}>{metric.value}</div>
              <p className={`text-sm ${metric.noteClass}`}>{metric.note}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <ProfitLossChart />
      </Card>

      <Card>
        <div className="border-b border-[#E8EDF4] px-6 py-5">
          <h2 className="text-[15px] font-semibold text-[#2C3A53]">Trade History</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b border-[#E8EDF4] text-sm text-[#7E8EA4]">
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Instrument</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Qty</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">P&amp;L</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {tradeHistory.map((trade, index) => (
                <tr key={`${trade.instrument}-${index}`} className="border-b border-[#EEF2F7] text-sm last:border-b-0">
                  <td className="px-6 py-5 text-[#64748B]">{trade.date}</td>
                  <td className="px-6 py-5 text-[#55657D]">{trade.instrument}</td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex rounded-md px-3 py-1 text-xs font-medium ${
                        trade.type === "Buy"
                          ? "bg-[#ECFDF4] text-[#22C55E]"
                          : "bg-[#FEEDEE] text-[#EF4444]"
                      }`}
                    >
                      {trade.type}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-[#64748B]">{trade.qty}</td>
                  <td className="px-6 py-5 text-[#64748B]">{trade.price}</td>
                  <td className="px-6 py-5">
                    <div
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        trade.positive ? "text-[#22C55E]" : "text-[#EF4444]"
                      }`}
                    >
                      {trade.positive ? <ArrowUpRight size={15} /> : <TrendingDown size={15} />}
                      <span>{trade.pnl}</span>
                      <span className="text-xs">{`(${trade.pnlPct})`}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex rounded-md px-3 py-1 text-xs font-medium ${
                        trade.open
                          ? "bg-[#EEF4FF] text-primary"
                          : "bg-[#EEF2F6] text-[#8090A6]"
                      }`}
                    >
                      {trade.open ? "Open" : "Closed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[270px_1fr]">
        <Card className="self-start">
          <div className="border-b border-[#E8EDF4] px-6 py-5">
            <h2 className="text-[15px] font-semibold text-[#2C3A53]">Performance</h2>
            <p className="mt-1 text-sm text-[#7E8EA4]">Win/Loss distribution</p>
          </div>
          <PerformanceDonut />
        </Card>

        <div className="hidden xl:block" />
      </div>
    </div>
  );
}
