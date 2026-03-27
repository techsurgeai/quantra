"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  AlertTriangle,
  BadgePercent,
  DollarSign,
  Shield,
} from "lucide-react";

function Slider({
  value,
  min,
  max,
  step = 1,
  color,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  color: string;
  onChange: (value: number) => void;
}) {
  const progress = ((value - min) / (max - min)) * 100;

  return (
    <div className="relative">
      <div className="h-2 rounded-full bg-[#D8DEE8]" />
      <div
        className={`absolute left-0 top-0 h-2 rounded-full ${color}`}
        style={{ width: `${progress}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 h-2 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:mt-[-6px] [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md"
        style={
          {
            ["--thumb-color" as string]: color,
          } as CSSProperties
        }
      />
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          background: var(--thumb-color);
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          border: 4px solid white;
          background: var(--thumb-color);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.15);
        }
      `}</style>
    </div>
  );
}

function Panel({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-[22px] border border-[#D6DEE8] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="border-b border-[#E1E7EF] px-6 py-5">
        <div className="mb-1 flex items-center gap-3">
          {icon}
          <h2 className="text-[15px] font-semibold text-[#2C3A53]">{title}</h2>
        </div>
        <p className="text-sm text-[#73839A]">{subtitle}</p>
      </div>
      <div className="px-6 py-6">{children}</div>
    </section>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-[#F5F7FB] px-4 py-4">
      <span className="text-[15px] text-[#66758D]">{label}</span>
      <span className="text-[15px] font-semibold text-[#2C3A53]">{value}</span>
    </div>
  );
}

export default function RiskManagementPage() {
  const [stopLoss, setStopLoss] = useState(5);
  const [takeProfit, setTakeProfit] = useState(10);
  const [maxAllocation, setMaxAllocation] = useState(25);

  const totalBalance = 127453;
  const stopLossAmount = totalBalance * (stopLoss / 100);
  const takeProfitTarget = totalBalance * (takeProfit / 100);
  const targetPerTrade = totalBalance * 0.1;
  const perPositionCap = totalBalance * (maxAllocation / 100);
  const allocatedPercent = 66.9;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <Panel
        title="Stop-Loss Settings"
        subtitle="Protect against losses"
        icon={<Shield size={18} className="text-red-500" />}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[15px] text-[#4C5C74]">Stop-Loss Percentage</span>
          <span className="text-[18px] font-semibold text-red-500">-{stopLoss}%</span>
        </div>

        <Slider
          value={stopLoss}
          min={1}
          max={20}
          color="bg-red-500"
          onChange={setStopLoss}
        />

        <div className="mt-3 mb-6 flex items-center justify-between text-sm text-[#8090A6]">
          <span>1%</span>
          <span>20%</span>
        </div>

        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-red-500">
          <div className="mb-1 flex items-center gap-3">
            <AlertTriangle size={17} />
            <span className="text-[15px] font-medium">Active Stop-Loss</span>
          </div>
          <p className="max-w-[390px] text-sm leading-7 text-red-500/90">
            Positions will automatically close when losses exceed {stopLoss}% to
            protect your capital.
          </p>
        </div>

        <div className="space-y-3">
          <StatRow
            label="Per Trade Limit"
            value={`$${stopLossAmount.toFixed(2)}`}
          />
          <StatRow
            label="Daily Loss Limit"
            value={`$${stopLossAmount.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`}
          />
        </div>
      </Panel>

      <Panel
        title="Take-Profit Settings"
        subtitle="Lock in gains automatically"
        icon={<BadgePercent size={18} className="text-green-500" />}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[15px] text-[#4C5C74]">Take-Profit Percentage</span>
          <span className="text-[18px] font-semibold text-green-500">+{takeProfit}%</span>
        </div>

        <Slider
          value={takeProfit}
          min={2}
          max={50}
          color="bg-green-500"
          onChange={setTakeProfit}
        />

        <div className="mt-3 mb-6 flex items-center justify-between text-sm text-[#8090A6]">
          <span>2%</span>
          <span>50%</span>
        </div>

        <div className="mb-6 rounded-2xl border border-green-100 bg-green-50 px-4 py-4 text-green-700">
          <div className="mb-1 flex items-center gap-3">
            <DollarSign size={17} />
            <span className="text-[15px] font-medium">Active Take-Profit</span>
          </div>
          <p className="max-w-[390px] text-sm leading-7 text-green-700/90">
            Positions will automatically close when profits reach {takeProfit}%
            to secure your gains.
          </p>
        </div>

        <div className="space-y-3">
          <StatRow
            label="Target Per Trade"
            value={`$${targetPerTrade.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`}
          />
          <StatRow
            label="Daily Profit Goal"
            value={`$${takeProfitTarget.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`}
          />
        </div>
      </Panel>

      <Panel
        title="Capital Allocation Limits"
        subtitle="Max capital per position"
        icon={<Shield size={18} className="text-primary" />}
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[15px] text-[#4C5C74]">Maximum Allocation</span>
          <span className="text-[18px] font-semibold text-primary">{maxAllocation}%</span>
        </div>

        <Slider
          value={maxAllocation}
          min={5}
          max={100}
          color="bg-primary"
          onChange={setMaxAllocation}
        />

        <div className="mt-3 mb-6 flex items-center justify-between text-sm text-[#8090A6]">
          <span>5%</span>
          <span>100%</span>
        </div>

        <div className="mb-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#F5F7FB] px-4 py-6">
            <p className="mb-2 text-sm text-[#66758D]">Max Per Position</p>
            <p className="text-[18px] font-semibold text-[#2C3A53]">
              ${perPositionCap.toFixed(2)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F5F7FB] px-4 py-6">
            <p className="mb-2 text-sm text-[#66758D]">Available Capital</p>
            <p className="text-[18px] font-semibold text-[#2C3A53]">$42,120</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F5F7FB] px-4 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm text-[#66758D]">Total Allocated</span>
            <span className="text-sm text-[#4C5C74]">{allocatedPercent}%</span>
          </div>
          <div className="h-2 rounded-full bg-[#D7DFEA]">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${allocatedPercent}%` }}
            />
          </div>
        </div>
      </Panel>

      <Panel
        title="Emergency Controls"
        subtitle="Instant risk management"
        icon={<AlertTriangle size={18} className="text-[#2C3A53]" />}
      >
        <div className="rounded-[18px] bg-gradient-to-b from-[#FF1E33] to-[#F20012] px-6 py-6 text-white">
          <div className="mb-5 flex items-start gap-4">
            <AlertTriangle size={32} />
            <div>
              <h3 className="text-[16px] font-semibold">Kill Switch</h3>
              <p className="text-sm text-white/90">Emergency shutdown</p>
            </div>
          </div>

          <button className="mb-5 w-full rounded-[14px] bg-white px-4 py-4 text-sm font-semibold text-red-600 transition hover:bg-red-50">
            CLOSE ALL POSITIONS
          </button>

          <p className="text-sm leading-7 text-white/90">
            Immediately closes all open positions and stops all automated
            trading strategies.
          </p>
        </div>

        <div className="mt-6 space-y-3">
          <button className="w-full rounded-[14px] bg-primary px-4 py-4 text-base font-medium text-white transition hover:bg-primary-hover">
            Pause All AI Strategies
          </button>
          <button className="w-full rounded-[14px] border border-primary bg-white px-4 py-4 text-base font-medium text-primary transition hover:bg-blue-50">
            Export Risk Report
          </button>
        </div>
      </Panel>
    </div>
  );
}
