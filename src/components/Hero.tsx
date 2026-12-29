import {
  Activity,
  BarChart3,
  ChevronRight,
  ClipboardCheck,
  HeartHandshake,
  MapPin,
  Play,
  TrendingUp,
} from 'lucide-react';
import { ReactNode } from 'react';

interface HeroProps {
  navbar: ReactNode;
  onGetStarted: () => void;
  onHowItWorks: () => void;
}

function CorePillarsStrip() {
  const items = [
    { icon: BarChart3, label: 'Biostatistics' },
    { icon: ClipboardCheck, label: 'Monitoring & Evaluation' },
    { icon: Activity, label: 'Public Health Analytics' },
    { icon: HeartHandshake, label: 'NGO & Health Programs' },
    { icon: MapPin, label: 'Lira, Northern Uganda' },
  ];

  return (
    <div className="w-full bg-[#0A8585]">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 py-5 sm:py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:justify-items-center sm:gap-y-5 sm:gap-x-6 text-white">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="inline-flex items-center gap-2 opacity-95"
              >
                <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white/15 shrink-0">
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" strokeWidth={2} />
                </span>
                <span className="font-display text-[13px] sm:text-[14.5px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Hero({ navbar, onGetStarted, onHowItWorks }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-mint-grid">
      {/* Luminous atmospheric radial teal glows matching layout */}
      <div className="hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Decorative geometric square mosaic cluster on left edge */}
      <div
        className="pointer-events-none absolute left-0 top-[46%] hidden sm:block select-none"
        aria-hidden="true"
      >
        <div className="relative h-44 w-44">
          <span className="absolute left-0 top-10 h-14 w-6 bg-[#0A8585]/12" />
          <span className="absolute left-6 top-20 h-12 w-12 bg-[#0A8585]/14" />
          <span className="absolute left-[72px] top-12 h-8 w-8 bg-[#0A8585]/13" />
          <span className="absolute left-[72px] top-2 h-4 w-4 bg-[#0A8585]/16" />
          <span className="absolute left-[106px] top-2 h-7 w-7 bg-[#0A8585]/12" />
          <span className="absolute left-[72px] top-[128px] h-11 w-11 bg-[#0A8585]/13" />
          <span className="absolute left-[132px] top-[98px] h-5 w-5 bg-[#0A8585]/14" />
        </div>
      </div>

      {/* Subtle right edge geometric squares */}
      <div
        className="pointer-events-none absolute right-2 top-[20%] hidden xl:block select-none"
        aria-hidden="true"
      >
        <div className="relative h-32 w-24">
          <span className="absolute right-0 top-0 h-10 w-10 bg-[#0A8585]/10" />
          <span className="absolute right-12 top-10 h-6 w-6 bg-[#0A8585]/12" />
          <span className="absolute right-4 top-20 h-7 w-7 bg-[#0A8585]/08" />
        </div>
      </div>

      {/* Top navigation sits inside the pale mint grid canvas */}
      {navbar}

      {/* Main Hero Content */}
      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8 pt-10 pb-14 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="relative mx-auto max-w-[820px] text-center">
          {/* Top location & domain label */}
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-[#D4E7E7] bg-white/88 px-3.5 sm:px-4 py-1.5 text-[12px] sm:text-[13px] font-medium text-[#356363] shadow-[0_2px_10px_rgba(10,133,133,0.06)] backdrop-blur-sm">
            <TrendingUp className="h-3.5 w-3.5 text-[#0A8585] shrink-0" strokeWidth={2.2} />
            <span>VitalStat Solutions · Lira, Northern Uganda</span>
          </div>

          {/* Two-tone Display Headline */}
          <h1
            className="mt-6 sm:mt-7 font-display text-[30px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.14] sm:leading-[1.12] tracking-[-0.025em] text-[#1C2323]"
            style={{ textWrap: 'balance' }}
          >
            From health data to evidence:{' '}
            <span className="block text-[#0A8585] mt-1">
              Supporting NGOs &amp; health programs
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-5 sm:mt-6 max-w-[580px] text-[14.5px] sm:text-[16.5px] leading-[1.65] text-[#556767]">
            VitalStat Solutions provides Biostatistics, Monitoring &amp; Evaluation, and Public
            Health Data Analytics to help NGOs and health programs turn field and routine data into
            dependable evidence.
          </p>

          {/* Primary + Secondary CTA Pair */}
          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-1.5 rounded-full bg-[#0A8585] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(10,133,133,0.26)] transition-all duration-200 hover:bg-[#076B6B] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2"
            >
              <span>Get Started</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
            </button>

            <button
              type="button"
              onClick={onHowItWorks}
              className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#C6DFDF] bg-white/85 px-6 py-3.5 text-[15px] font-semibold text-[#1C2323] backdrop-blur-sm transition-all duration-200 hover:border-[#0A8585]/50 hover:bg-white hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2"
            >
              <span>How It Works</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A8585] text-white shrink-0">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-width Teal Practice Pillars Strip */}
      <CorePillarsStrip />
    </section>
  );
}
