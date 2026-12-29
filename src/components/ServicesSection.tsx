import {
  Activity,
  ArrowUpRight,
  BarChart3,
  ClipboardCheck,
  FileSpreadsheet,
  LineChart,
  PieChart,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const iconClass = 'h-5 w-5 text-white';
  switch (iconKey) {
    case 'biostat':
      return <BarChart3 className={iconClass} strokeWidth={1.9} />;
    case 'me':
      return <ClipboardCheck className={iconClass} strokeWidth={1.9} />;
    case 'publichealth':
      return <Activity className={iconClass} strokeWidth={1.9} />;
    case 'surveys':
      return <FileSpreadsheet className={iconClass} strokeWidth={1.9} />;
    case 'modeling':
      return <LineChart className={iconClass} strokeWidth={1.9} />;
    case 'reporting':
      return <PieChart className={iconClass} strokeWidth={1.9} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <h2
            className="font-display text-[32px] sm:text-[40px] lg:text-[44px] font-bold tracking-[-0.025em] text-[#1C2323]"
            style={{ textWrap: 'balance' }}
          >
            Our Core Services &amp; Areas of Work
          </h2>
          <p className="mt-3.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#607070]">
            Focused statistical, monitoring &amp; evaluation, and public health analytics support
            built for NGOs and health programs
          </p>
        </div>

        {/* 3x2 Service Grid preserving exact card styling */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className="group relative flex flex-col items-start rounded-2xl border border-[#D8E7E7] bg-[#EFF6F6] p-7 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A8585]/45 hover:bg-[#EAF4F4] hover:shadow-[0_14px_32px_rgba(10,133,133,0.09)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2"
            >
              {/* Circular Teal Icon with subtle inner dashed ring */}
              <div className="flex w-full items-start justify-between">
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0A8585] shadow-[0_6px_14px_rgba(10,133,133,0.22)] transition-transform duration-200 group-hover:scale-105">
                  <span
                    className="pointer-events-none absolute inset-[3.5px] rounded-full border border-dashed border-white/40"
                    aria-hidden="true"
                  />
                  <ServiceIcon iconKey={service.iconKey} />
                </span>

                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0A8585] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <p className="mt-5 text-[11.5px] font-semibold text-[#0A8585]">
                {service.category}
              </p>

              <h3 className="mt-1 font-display text-[20px] font-bold tracking-[-0.015em] text-[#1C2323]">
                {service.title}
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5B6B6B]">
                {service.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0A8585] opacity-85 transition-opacity group-hover:opacity-100">
                <span>View service scope</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
