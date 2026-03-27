"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LogoutConfirmDialog from "@/components/dashboard/LogoutConfirmDialog";
import {
  Brain,
  Check,
  ChevronDown,
  Lock,
  LogOut,
  Shield,
  TrendingUp,
  User,
  X,
} from "lucide-react";

function Card({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-[22px] border border-[#E3E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="px-6 py-5">
        <div className="mb-1 flex items-center gap-2.5">
          {icon}
          <h2 className="text-[15px] font-semibold text-[#24324B]">{title}</h2>
        </div>
        {subtitle ? <p className="text-sm text-[#7E8EA4]">{subtitle}</p> : null}
      </div>
      <div className="px-6 pb-6">{children}</div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-2 block text-xs font-medium text-[#24324B]">{children}</label>;
}

function TextField({ value }: { value: string }) {
  return (
    <input
      readOnly
      value={value}
      className="w-full rounded-xl border border-[#EEF2F6] bg-[#FAFBFD] px-4 py-3 text-sm text-[#8896AA] outline-none"
    />
  );
}

function SelectField({ value }: { value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#EEF2F6] bg-[#FAFBFD] px-4 py-3 text-sm text-[#8896AA]">
      <span>{value}</span>
      <ChevronDown size={16} className="text-[#B0BBCB]" />
    </div>
  );
}

function Toggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative h-6 w-10 rounded-full transition ${
        enabled ? "bg-primary" : "bg-[#D5DBE5]"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
          enabled ? "left-5" : "left-1"
        }`}
      />
    </button>
  );
}

function Slider({
  value,
  min,
  max,
  color,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  color: string;
  onChange: (value: number) => void;
}) {
  const progress = ((value - min) / (max - min)) * 100;

  return (
    <div className="relative">
      <div className="h-2 rounded-full bg-[#DDE3EC]" />
      <div
        className="absolute left-0 top-0 h-2 rounded-full"
        style={{ width: `${progress}%`, backgroundColor: color }}
      />
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 h-2 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:mt-[-5px] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-md"
      />
    </div>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const [tradingMode, setTradingMode] = useState("AI-Assisted");
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [assetTypes, setAssetTypes] = useState({
    stocks: true,
    commodities: true,
    forex: false,
  });
  const [aiModel, setAiModel] = useState("Advanced Model");
  const [newsBasedTrading, setNewsBasedTrading] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(65);
  const [approvalLimit, setApprovalLimit] = useState(10);
  const [defaultStopLoss, setDefaultStopLoss] = useState(2);
  const [defaultTakeProfit, setDefaultTakeProfit] = useState(5);
  const [dailyLossLimit, setDailyLossLimit] = useState(15);
  const [capitalLimit, setCapitalLimit] = useState(60);

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-[30px] font-semibold text-[#24324B]">Settings</h1>
          <p className="mt-1 text-sm text-[#7E8EA4]">
            Manage your account, trading preferences, and security settings
          </p>
        </div>

        <Card title="Account" icon={<User size={16} className="text-[#5D6C83]" />}>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <Label>User Name</Label>
              <TextField value="John Anderson" />
            </div>
            <div>
              <Label>Email Address</Label>
              <TextField value="john.anderson@trading.com" />
            </div>
            <div>
              <Label>Base Currency</Label>
              <SelectField value="USD - US Dollar" />
            </div>
            <div>
              <Label>Time Zone</Label>
              <SelectField value="EST - Eastern Time" />
            </div>
            <div className="md:col-span-2 max-w-[240px]">
              <Label>Language</Label>
              <SelectField value="English" />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowLogoutDialog(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#F2D6D8] bg-white px-4 py-3 text-sm font-medium text-[#EF4444] transition hover:bg-red-50"
          >
            <LogOut size={14} />
            Log Out
          </button>
        </Card>

        <Card
          title="Trading Preferences"
          icon={<TrendingUp size={16} className="text-[#5D6C83]" />}
        >
        <div className="mb-6 grid gap-3 md:grid-cols-3">
          {[
            { title: "Manual", description: "Full control over trades" },
            { title: "AI-Assisted", description: "AI suggestions with approval" },
            { title: "Autonomous", description: "Fully automated trading" },
          ].map((mode) => {
            const active = tradingMode === mode.title;
            return (
              <button
                key={mode.title}
                onClick={() => setTradingMode(mode.title)}
                className={`rounded-2xl border px-4 py-4 text-left transition ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-[#D9E0EA] bg-white text-[#24324B]"
                }`}
              >
                <div className="text-sm font-semibold">{mode.title}</div>
                <div className={`mt-1 text-xs ${active ? "text-white/80" : "text-[#8C9AAF]"}`}>
                  {mode.description}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <Label>Default Trade Size</Label>
            <TextField value="100" />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">Number of shares/contracts</p>
          </div>
          <div>
            <Label>Maximum Trade Amount</Label>
            <TextField value="50000" />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">Maximum per order (USD)</p>
          </div>
        </div>

        <div className="mt-8">
          <Label>Asset Types</Label>
          <div className="space-y-4">
            {[
              { key: "stocks", label: "Stocks" },
              { key: "commodities", label: "Commodities" },
              { key: "forex", label: "Forex" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-[#24324B]">
                  <span>{item.label}</span>
                  {assetTypes[item.key as keyof typeof assetTypes] ? (
                    <Check size={14} className="text-[#22C55E]" />
                  ) : null}
                </div>
                <Toggle
                  enabled={assetTypes[item.key as keyof typeof assetTypes]}
                  onToggle={() =>
                    setAssetTypes((prev) => ({
                      ...prev,
                      [item.key]: !prev[item.key as keyof typeof prev],
                    }))
                  }
                />
              </div>
            ))}
          </div>
        </div>
        </Card>

        <Card
          title="AI Strategy Settings"
          icon={<Brain size={16} className="text-[#5D6C83]" />}
        >
        <div className="mb-8">
          <Label>AI Model</Label>
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { title: "Simple Model", description: "Basic technical analysis" },
              { title: "Advanced Model", description: "Multi-factor deep learning" },
            ].map((model) => {
              const active = aiModel === model.title;
              return (
                <button
                  key={model.title}
                  onClick={() => setAiModel(model.title)}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    active
                      ? "border-primary bg-primary text-white"
                      : "border-[#D9E0EA] bg-white text-[#24324B]"
                  }`}
                >
                  <div className="text-sm font-semibold">{model.title}</div>
                  <div className={`mt-1 text-xs ${active ? "text-white/80" : "text-[#8C9AAF]"}`}>
                    {model.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-7">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>AI Confidence Threshold</span>
              <span className="text-primary">{confidenceThreshold}%</span>
            </div>
            <Slider
              value={confidenceThreshold}
              min={0}
              max={100}
              color="#4E7CF3"
              onChange={setConfidenceThreshold}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Minimum confidence level required for AI to execute trades
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-[#24324B]">News-Based Trading</div>
              <p className="mt-1 text-[11px] text-[#9AA8BE]">
                Allow AI to trade based on breaking news sentiment
              </p>
            </div>
            <Toggle enabled={newsBasedTrading} onToggle={() => setNewsBasedTrading((v) => !v)} />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>User Approval for Trades Above</span>
              <span className="text-primary">${approvalLimit}k</span>
            </div>
            <Slider
              value={approvalLimit}
              min={0}
              max={50}
              color="#4E7CF3"
              onChange={setApprovalLimit}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Require manual approval for trades exceeding this amount
            </p>
          </div>
        </div>
        </Card>

        <Card
          title="Risk Management"
          icon={<Shield size={16} className="text-[#5D6C83]" />}
        >
        <div className="grid gap-7 md:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>Default Stop-Loss</span>
              <span className="text-[#EF4444]">{defaultStopLoss}%</span>
            </div>
            <Slider
              value={defaultStopLoss}
              min={0}
              max={20}
              color="#FF2D2D"
              onChange={setDefaultStopLoss}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Automatic stop-loss percentage for all trades
            </p>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>Default Take-Profit</span>
              <span className="text-[#22C55E]">{defaultTakeProfit}%</span>
            </div>
            <Slider
              value={defaultTakeProfit}
              min={0}
              max={20}
              color="#22C55E"
              onChange={setDefaultTakeProfit}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Automatic take-profit percentage for all trades
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>Daily Loss Limit</span>
              <span className="text-[#EF4444]">{dailyLossLimit}%</span>
            </div>
            <Slider
              value={dailyLossLimit}
              min={0}
              max={30}
              color="#4E7CF3"
              onChange={setDailyLossLimit}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Stop all trading when daily loss exceeds this threshold
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#24324B]">
              <span>Capital Allocation Limit</span>
              <span className="text-primary">{capitalLimit}%</span>
            </div>
            <Slider
              value={capitalLimit}
              min={0}
              max={100}
              color="#4E7CF3"
              onChange={setCapitalLimit}
            />
            <p className="mt-2 text-[11px] text-[#9AA8BE]">
              Maximum percentage of capital available for trading
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <div className="w-full max-w-[280px]">
            <button className="w-full rounded-xl bg-black px-4 py-4 text-sm font-medium text-white transition hover:bg-[#111827]">
              Emergency Kill Switch
            </button>
            <p className="mt-3 text-center text-[11px] text-[#9AA8BE]">
              Close all positions and halt all trading immediately
            </p>
          </div>
        </div>
        </Card>

        <Card title="Security" icon={<Lock size={16} className="text-[#5D6C83]" />}>
          <div className="space-y-6">
          <div>
            <Label>Password</Label>
            <button className="rounded-xl border border-[#E0E6EF] bg-white px-4 py-3 text-sm font-medium text-[#24324B] transition hover:bg-[#F8FAFD]">
              Change Password
            </button>
          </div>

          <div className="flex items-center justify-between border-b border-[#EEF2F6] pb-6">
            <div>
              <div className="text-xs font-medium text-[#24324B]">Two-Factor Authentication</div>
              <p className="mt-1 text-[11px] text-[#9AA8BE]">
                Add an extra layer of security to your account
              </p>
            </div>
            <Toggle enabled={twoFactorAuth} onToggle={() => setTwoFactorAuth((v) => !v)} />
          </div>

          <div>
            <div className="mb-4 text-xs font-medium text-[#24324B]">Active Sessions</div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#E3E8F0] bg-[#FAFBFD] px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-[#24324B]">Current Session</span>
                      <span className="rounded-md bg-[#EAFBF2] px-2 py-0.5 text-[10px] font-medium text-[#22C55E]">
                        Active
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#7E8EA4]">Chrome on macOS • New York, US</p>
                    <p className="mt-1 text-[11px] text-[#A0AEC0]">Last active: Just now</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E3E8F0] bg-[#FAFBFD] px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-[#24324B]">Mobile Session</div>
                    <p className="mt-2 text-xs text-[#7E8EA4]">Safari on iOS • New York, US</p>
                    <p className="mt-1 text-[11px] text-[#A0AEC0]">Last active: 2 hours ago</p>
                  </div>
                  <button className="rounded-lg border border-[#F2D6D8] bg-white px-3 py-2 text-xs font-medium text-[#EF4444] transition hover:bg-red-50">
                    Revoke
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[#EEF2F6] pt-5">
            <div className="mb-4 text-xs font-medium text-[#24324B]">Recent Login Activity</div>
            <div className="space-y-4">
              {[
                { location: "New York, US", time: "2 min ago", ok: true },
                { location: "New York, US", time: "3 hours ago", ok: true },
                { location: "New York, US", time: "Yesterday, 9:32 PM", ok: true },
                { location: "London, UK", time: "Yesterday, 2:15 PM", ok: false },
              ].map((item, index) => (
                <div key={`${item.location}-${index}`} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    {item.ok ? (
                      <Check size={14} className="text-[#22C55E]" />
                    ) : (
                      <X size={14} className="text-[#EF4444]" />
                    )}
                    <span className="text-[#24324B]">{item.location}</span>
                  </div>
                  <span className="text-[#9AA8BE]">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
        </Card>
      </div>

      <LogoutConfirmDialog
        open={showLogoutDialog}
        onClose={() => setShowLogoutDialog(false)}
        onConfirm={() => router.push("/")}
      />
    </>
  );
}
