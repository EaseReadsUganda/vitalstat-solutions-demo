import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  Compass,
  FileText,
  Layers,
} from 'lucide-react';
import { PROCESS_STEPS, WORK_AREA_TILES, WorkAreaTile } from '../data/siteData';

interface ProcessAndFocusAreasProps {
  onJumpToContact: (servicePillar?: string) => void;
}

function WorkAreaIcon({ id }: { id: WorkAreaTile['id'] }) {
  switch (id) {
    case 'study':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A8585]/14 text-[#0A8585]">
          <Compass className="h-5 w-5" strokeWidth={2} />
        </span>
      );
    case 'me_framework':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B]/16 text-[#D97706]">
          <ClipboardCheck className="h-5 w-5" strokeWidth={2} />
        </span>
      );
    case 'surveys':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#4C6EF5]/14 text-[#3B5BDB]">
          <Layers className="h-5 w-5" strokeWidth={2} />
        </span>
      );
    case 'indicators':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0284C7]/14 text-[#0369A1]">
          <Activity className="h-5 w-5" strokeWidth={2} />
        </span>
      );
    case 'modeling':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAB308]/18 text-[#B45309]">
          <BarChart3 className="h-5 w-5" strokeWidth={2} />
        </span>
      );
    case 'briefs':
      return (
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A8585]/15 text-[#086A6A]">
          <FileText className="h-5 w-5" strokeWidth={2} />
        </span>
      );
  }
}

export function ProcessAndFocusAreas({ onJumpToContact }: ProcessAndFocusAreasProps) {
  const [selectedId, setSelectedId] = useState<WorkAreaTile['id']>('me_framework');
  const activeTile =
    WORK_AREA_TILES.find((item) => item.id === selectedId) ?? WORK_AREA_TILES[0];

  const getById = (id: WorkAreaTile['id']) => WORK_AREA_TILES.find((i) => i.id === id)!;

  const renderTile = (item: WorkAreaTile, sizeClass = 'h-[98px] w-[96px]') => {
    const isSelected = selectedId === item.id;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedId(item.id)}
        className={`group flex ${sizeClass} flex-col items-center justify-center rounded-xl border px-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] ${
          isSelected
            ? 'border-[#0A8585] bg-white shadow-[0_14px_30px_rgba(10,133,133,0.18)] -translate-y-1'
            : 'border-[#B8D7D9] bg-[#C6E0E2]/70 hover:bg-white/95 hover:border-[#0A8585]/50 hover:-translate-y-0.5 shadow-[0_8px_18px_rgba(10,133,133,0.08)]'
        }`}
      >
        <WorkAreaIcon id={item.id} />
        <span className="mt-2 text-[10.5px] font-semibold text-[#1E3131] text-center leading-tight">
          {item.shortLabel}
        </span>
      </button>
    );
  };

  return (
    <>
      {/* Full-Width Solid Teal "How We Work" 4-Step Process Banner */}
      <section id="process" className="relative overflow-hidden bg-[#0A8585] py-16 sm:py-20">
        <svg
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 text-white/20"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="150" cy="40" r="110" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="150" cy="40" r="82" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <svg
          className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 text-white/15"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="50" cy="150" r="110" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8 text-center">
          <h2
            className="font-display text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-[-0.02em] text-white"
            style={{ textWrap: 'balance' }}
          >
            How We Work With Health Programs
          </h2>
          <p className="mx-auto mt-3.5 max-w-[600px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/85">
            A clear four-stage collaboration process designed for NGOs and public health teams—from
            initial indicator and study scoping through clear, usable reporting.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/28 bg-[#8BCACA]/48 px-5 py-7 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <p className="font-display text-[32px] sm:text-[36px] font-bold leading-none tracking-tight text-[#0B3636] tabular-nums">
                  {item.step}
                </p>
                <p className="mt-2.5 font-display text-[15px] font-bold text-[#0B3636]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-snug text-[#154B4B]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Mint Grid NGO & Health Program Focus Areas Band */}
      <section
        id="focus-areas"
        className="relative overflow-hidden bg-mint-grid-subtle border-b border-[#DCEBEB] py-16 sm:py-20"
      >
        <div
          className="pointer-events-none absolute right-[12%] top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#0A8585]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Info + Active Focus Area Details */}
            <div className="lg:col-span-5">
              <h2
                className="font-display text-[26px] sm:text-[34px] font-bold leading-[1.18] tracking-[-0.02em] text-[#1C2323]"
                style={{ textWrap: 'balance' }}
              >
                Focused Support Across Every Stage of Health Program Data
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.68] text-[#5B6B6B]">
                Select any focus area to see how our Biostatistics, Monitoring &amp; Evaluation, and
                Public Health Data Analytics services apply to NGO and health program work.
              </p>

              <div className="mt-6 rounded-2xl border border-[#D4E6E6] bg-white/90 p-5 shadow-[0_8px_24px_rgba(10,133,133,0.06)] backdrop-blur-sm">
                <p className="text-[11px] font-semibold text-[#0A8585]">
                  {activeTile.servicePillar}
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#1C2323]">
                  {activeTile.name}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#5B6B6B]">
                  {activeTile.description}
                </p>
                <button
                  type="button"
                  onClick={() => onJumpToContact(activeTile.servicePillar)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A8585] hover:text-[#076666] cursor-pointer"
                >
                  <span>Inquire about {activeTile.servicePillar}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right Staggered 6-Tile Focus Area Mosaic */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="hidden sm:flex items-center gap-4">
                <div className="flex flex-col items-center">
                  {renderTile(getById('study'), 'h-[98px] w-[96px]')}
                </div>

                <div className="flex flex-col items-center gap-4 -mt-3">
                  {renderTile(getById('me_framework'), 'h-[112px] w-[108px]')}
                  {renderTile(getById('indicators'), 'h-[96px] w-[94px]')}
                </div>

                <div className="flex flex-col items-center gap-4 mt-5">
                  {renderTile(getById('surveys'), 'h-[96px] w-[96px]')}
                  {renderTile(getById('modeling'), 'h-[110px] w-[106px]')}
                </div>

                <div className="flex flex-col items-center -mt-2">
                  {renderTile(getById('briefs'), 'h-[98px] w-[98px]')}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:hidden w-full max-w-[358px]">
                {WORK_AREA_TILES.map((item) => renderTile(item, 'h-[92px] w-full'))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
