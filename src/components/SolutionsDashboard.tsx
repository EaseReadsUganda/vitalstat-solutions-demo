import { useState } from 'react';
import {
  Activity,
  BarChart2,
  Check,
  ChevronRight,
  ClipboardList,
  FileText,
  HelpCircle,
  Mail,
  SlidersHorizontal,
} from 'lucide-react';
import { DASHBOARD_VIEWS, DashboardTabKey } from '../data/siteData';

interface SolutionsDashboardProps {
  activeTab: DashboardTabKey;
  onChangeTab: (tab: DashboardTabKey) => void;
  onJumpToContact: () => void;
}

function buildPolylinePoints(values: number[], width: number, height: number): string {
  const stepX = width / (values.length - 1);
  return values
    .map((val, idx) => {
      const x = idx * stepX;
      const y = height - (val / 100) * (height - 12) - 6;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildAreaPath(values: number[], width: number, height: number): string {
  const pts = buildPolylinePoints(values, width, height);
  return `M 0,${height} L ${pts} L ${width},${height} Z`;
}

export function SolutionsDashboard({
  activeTab,
  onChangeTab,
  onJumpToContact,
}: SolutionsDashboardProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const currentView = DASHBOARD_VIEWS[activeTab];

  const sidebarItems: { key: DashboardTabKey; label: string; icon: typeof BarChart2 }[] = [
    { key: 'biostatistics', label: 'Biostatistics', icon: BarChart2 },
    { key: 'monitoring', label: 'M&E Tracking', icon: ClipboardList },
    { key: 'publicHealth', label: 'Public Health', icon: Activity },
    { key: 'reporting', label: 'Reporting', icon: FileText },
  ];

  // Donut arc computation
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <section id="solutions" className="bg-white pb-20 pt-4 sm:pb-28 lg:pb-32 scroll-mt-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <h2
              className="font-display text-[28px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.16] tracking-[-0.025em] text-[#1C2323]"
              style={{ textWrap: 'balance' }}
            >
              Structured analytics for health programs at every stage
            </h2>

            <p className="mt-5 text-[15px] sm:text-[15.5px] leading-[1.7] text-[#5B6B6B]">
              NGOs and public health teams often work with complex field surveys, multi-site
              indicators, and routine health records. VitalStat Solutions organizes these datasets
              into clear statistical workflows and reproducible visual summaries.
            </p>

            {/* Concise Practice Highlights */}
            <ul className="mt-6 space-y-3 text-[14.5px] text-[#354646]">
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                <span>Biostatistical study design, data validation, and inferential modeling</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                <span>Monitoring &amp; evaluation indicator frameworks from baseline to endline</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                </span>
                <span>Clear public health data analytics summaries for program decision-making</span>
              </li>
            </ul>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[#0A8585] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(10,133,133,0.22)] transition-all duration-200 hover:bg-[#076B6B] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2"
              >
                <span>Discuss Your Program</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <span className="text-xs text-[#647575]">
                Switch tabs on the illustrative preview to inspect sample views
              </span>
            </div>
          </div>

          {/* Right Illustrative Interactive Analytical Preview Window */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#DCEBEB] bg-white shadow-[0_24px_60px_rgba(11,88,88,0.11)]">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                {/* Left Mini Sidebar */}
                <aside className="flex flex-row sm:flex-col justify-between border-b sm:border-b-0 sm:border-r border-[#EAF2F2] bg-[#F8FBFB] p-3 sm:p-3.5 sm:col-span-3">
                  <div className="w-full">
                    {/* Window dots */}
                    <div className="mb-4 hidden sm:flex items-center gap-1.5 px-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F06449]/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F5B73B]/85" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/85" />
                    </div>

                    <div className="flex sm:flex-col gap-1.5 sm:gap-1 overflow-x-auto pb-0.5 sm:pb-0">
                      {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.key;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => onChangeTab(item.key)}
                            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isActive
                                ? 'bg-[#0A8585] text-white shadow-sm'
                                : 'text-[#5A6C6C] hover:bg-[#EAF4F4] hover:text-[#1C2323]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}

                      <div className="hidden sm:flex flex-col gap-1 pt-2 mt-2 border-t border-[#E6F0F0]">
                        <button
                          type="button"
                          onClick={onJumpToContact}
                          className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[#6B7D7D] hover:bg-[#EAF4F4] hover:text-[#1C2323] cursor-pointer"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                          <span>Study Scope</span>
                        </button>
                        <a
                          href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                          className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[#6B7D7D] hover:bg-[#EAF4F4] hover:text-[#1C2323]"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          <span>Email Us</span>
                        </a>
                        <button
                          type="button"
                          onClick={onJumpToContact}
                          className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[#6B7D7D] hover:bg-[#EAF4F4] hover:text-[#1C2323] cursor-pointer"
                        >
                          <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>Contact</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Mini workspace footer */}
                  <div className="hidden sm:flex items-center gap-2 border-t border-[#E6F0F0] pt-3 mt-4 px-1">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1C2323] text-[10px] font-bold text-white">
                      V
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-[#1C2323]">VitalStat</p>
                      <p className="truncate text-[10px] text-[#708282]">Illustrative UI</p>
                    </div>
                  </div>
                </aside>

                {/* Main Illustrative Dashboard Canvas */}
                <div className="p-3.5 sm:p-5 sm:col-span-9 bg-white">
                  {/* Clear Illustrative Notice Header */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#EDF4F4] pb-2.5">
                    <span className="text-xs font-bold text-[#1C2323]">
                      {currentView.label} — Illustrative View
                    </span>
                    <span className="text-[10.5px] font-medium text-[#5E7474]">
                      Generic sample data only
                    </span>
                  </div>

                  {/* Top 4 Summary Cards Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {currentView.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-[#EDF4F4] bg-[#FAFCFC] p-3 transition-colors hover:border-[#CDE2E2]"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: kpi.accent }}
                            aria-hidden="true"
                          />
                          <span className="truncate text-[10px] font-semibold text-[#0A8585]">
                            {kpi.tag}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-[14px] sm:text-[15px] font-bold text-[#1C2323] leading-none truncate">
                          {kpi.value}
                        </p>
                        <p className="mt-1 truncate text-[10px] text-[#6B7C7C]">{kpi.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Middle Row: Illustrative Grouped Bar Chart + Structure List */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-3.5">
                    {/* Grouped Bar Chart */}
                    <div className="md:col-span-7 rounded-xl border border-[#EDF4F4] bg-[#FAFCFC] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1C2323]">
                          Illustrative Comparison
                        </span>
                        <div className="flex items-center gap-2.5 text-[10px] text-[#687A7A]">
                          <span className="inline-flex items-center gap-1">
                            <span className="h-2 w-2 rounded-xs bg-[#F5B73B]" />
                            Series A
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <span className="h-2 w-2 rounded-xs bg-[#4C6EF5]" />
                            Series B
                          </span>
                        </div>
                      </div>

                      {/* Interactive Bars */}
                      <div className="relative mt-4 flex h-[116px] items-end justify-between gap-1.5 sm:gap-2 px-1">
                        {currentView.performance.map((point, idx) => {
                          const isHovered = hoveredIdx === idx;
                          return (
                            <div
                              key={point.period}
                              onMouseEnter={() => setHoveredIdx(idx)}
                              onMouseLeave={() => setHoveredIdx(null)}
                              className="relative flex flex-1 flex-col items-center h-full justify-end cursor-pointer"
                            >
                              {isHovered && (
                                <div className="pointer-events-none absolute -top-7 z-10 rounded-md bg-[#1C2323] px-2 py-0.5 text-[10px] font-semibold text-white whitespace-nowrap shadow-md tabular-nums">
                                  Sample {point.seriesA} / {point.seriesB}
                                </div>
                              )}
                              <div className="flex items-end gap-1 h-[92px]">
                                <div
                                  className="w-2 sm:w-2.5 rounded-t-sm bg-[#F5B73B] transition-all duration-200"
                                  style={{
                                    height: `${point.seriesA}%`,
                                    opacity: hoveredIdx === null || isHovered ? 1 : 0.45,
                                  }}
                                />
                                <div
                                  className="w-2 sm:w-2.5 rounded-t-sm bg-[#4C6EF5] transition-all duration-200"
                                  style={{
                                    height: `${point.seriesB}%`,
                                    opacity: hoveredIdx === null || isHovered ? 1 : 0.45,
                                  }}
                                />
                              </div>
                              <span className="mt-1.5 text-[10px] text-[#7A8B8B]">
                                {point.period}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Methodological Attributes Summary */}
                    <div className="md:col-span-5 rounded-xl border border-[#EDF4F4] bg-[#FAFCFC] p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1C2323]">Structure</span>
                        <Activity className="h-3.5 w-3.5 text-[#0A8585]" />
                      </div>
                      <dl className="mt-3 space-y-2">
                        {currentView.details.map((row) => (
                          <div
                            key={row.label}
                            className="flex items-center justify-between gap-2 border-b border-[#EBF2F2] pb-1.5 last:border-b-0 last:pb-0 text-[11px]"
                          >
                            <dt className="text-[#6B7C7C]">{row.label}</dt>
                            <dd className="font-semibold text-[#1C2323] text-right">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Bottom Row: Illustrative Trend Curve + Distribution Donut */}
                  <div className="mt-3.5 grid grid-cols-1 md:grid-cols-12 gap-3.5">
                    {/* Trend Curve Chart */}
                    <div className="md:col-span-7 rounded-xl border border-[#EDF4F4] bg-[#FAFCFC] p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1C2323]">
                          Illustrative Trend
                        </span>
                        <span className="rounded-md bg-[#0A8585] px-2 py-0.5 text-[10px] font-bold text-white">
                          {currentView.trendBadge}
                        </span>
                      </div>

                      <div className="mt-3 h-[84px] w-full">
                        <svg
                          viewBox="0 0 260 84"
                          className="h-full w-full overflow-visible"
                          preserveAspectRatio="none"
                        >
                          <defs>
                            <linearGradient id="vitalTealArea" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#0A8585" stopOpacity="0.24" />
                              <stop offset="100%" stopColor="#0A8585" stopOpacity="0.01" />
                            </linearGradient>
                          </defs>
                          <line x1="0" y1="22" x2="260" y2="22" stroke="#E4EFEF" strokeWidth="1" />
                          <line x1="0" y1="52" x2="260" y2="52" stroke="#E4EFEF" strokeWidth="1" />

                          <path
                            d={buildAreaPath(currentView.trendPrimary, 260, 80)}
                            fill="url(#vitalTealArea)"
                          />
                          <polyline
                            fill="none"
                            stroke="#F5B73B"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={buildPolylinePoints(currentView.trendSecondary, 260, 80)}
                          />
                          <polyline
                            fill="none"
                            stroke="#0A8585"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={buildPolylinePoints(currentView.trendPrimary, 260, 80)}
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Segmented Distribution Donut */}
                    <div className="md:col-span-5 rounded-xl border border-[#EDF4F4] bg-[#FAFCFC] p-3.5 flex flex-col justify-between">
                      <span className="text-xs font-bold text-[#1C2323]">
                        Illustrative Split
                      </span>
                      <div className="mt-2 flex items-center justify-center gap-3">
                        <div className="relative h-[84px] w-[84px] shrink-0">
                          <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
                            <circle
                              cx="44"
                              cy="44"
                              r={radius}
                              fill="none"
                              stroke="#E7F1F1"
                              strokeWidth="9"
                            />
                            {currentView.segments.map((seg) => {
                              const dashLength = (seg.pct / 100) * circumference;
                              const dashOffset = -(cumulativePct / 100) * circumference;
                              cumulativePct += seg.pct;
                              return (
                                <circle
                                  key={seg.label}
                                  cx="44"
                                  cy="44"
                                  r={radius}
                                  fill="none"
                                  stroke={seg.color}
                                  strokeWidth="9"
                                  strokeDasharray={`${Math.max(dashLength - 2.5, 0)} ${circumference}`}
                                  strokeDashoffset={dashOffset}
                                  strokeLinecap="round"
                                />
                              );
                            })}
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="font-display text-xs font-bold text-[#1C2323] leading-none">
                              {currentView.summaryCenter}
                            </span>
                            <span className="mt-0.5 text-[9px] text-[#6E8080]">
                              {currentView.summaryLabel}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1 text-[10px] text-[#5B6B6B]">
                          {currentView.segments.map((seg) => (
                            <div key={seg.label} className="flex items-center gap-1.5">
                              <span
                                className="h-2 w-2 rounded-full shrink-0"
                                style={{ backgroundColor: seg.color }}
                              />
                              <span className="whitespace-nowrap">{seg.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
