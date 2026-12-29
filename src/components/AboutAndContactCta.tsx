import { Building2, GraduationCap, Mail, MapPin, ShieldCheck } from 'lucide-react';

interface AboutAndContactCtaProps {
  onOpenContactModal: (prefill?: string) => void;
}

export function AboutAndContactCta({ onOpenContactModal }: AboutAndContactCtaProps) {
  return (
    <section id="about" className="bg-white pt-20 pb-20 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        {/* Header */}
        <div className="mx-auto max-w-[620px] text-center">
          <h2
            className="font-display text-[30px] sm:text-[40px] lg:text-[44px] font-bold tracking-[-0.025em] text-[#1C2323]"
            style={{ textWrap: 'balance' }}
          >
            About VitalStat Solutions
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#607070]">
            Dedicated biostatistics, monitoring &amp; evaluation, and public health data analytics
            grounded in rigorous statistical practice.
          </p>
        </div>

        {/* 3-Column Soft-Mint Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Founder Profile (Nixson Ayena with NA monogram — no face photo) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#DCEAEA] bg-[#EFF6F6] p-6 transition-all duration-200 hover:border-[#0A8585]/40 hover:shadow-[0_12px_28px_rgba(10,133,133,0.08)]">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0A8585]">Founder</span>
                <GraduationCap className="h-5 w-5 text-[#0A8585]/75" strokeWidth={1.8} />
              </div>

              <h3 className="mt-3.5 font-display text-lg font-bold text-[#1C2323]">
                Led by Nixson Ayena
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#455656]">
                VitalStat Solutions was founded by Nixson Ayena, a biostatistician and monitoring
                &amp; evaluation specialist who also serves as a statistician at Lira University.
                His work bridges academic statistical rigor with practical NGO and public health
                program needs.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#DCEAEA]">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A8585] font-display text-xs font-bold tracking-wide text-white shrink-0"
                aria-hidden="true"
              >
                NA
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#1C2323]">
                  Nixson Ayena
                </p>
                <p className="text-xs text-[#647676]">
                  Biostatistician &amp; M&amp;E Specialist · Statistician, Lira University
                </p>
              </div>
            </div>
          </article>

          {/* Card 2: Built for NGOs & Health Programs */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#DCEAEA] bg-[#EFF6F6] p-6 transition-all duration-200 hover:border-[#0A8585]/40 hover:shadow-[0_12px_28px_rgba(10,133,133,0.08)]">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0A8585]">Who We Serve</span>
                <Building2 className="h-5 w-5 text-[#0A8585]/75" strokeWidth={1.8} />
              </div>

              <h3 className="mt-3.5 font-display text-lg font-bold text-[#1C2323]">
                NGOs &amp; Health Programs
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#455656]">
                Every engagement is structured around the real reporting, evaluation, and analytical
                requirements of non-governmental organizations and health programs—keeping methods
                transparent and outputs practical for program teams.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#DCEAEA]">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0"
                aria-hidden="true"
              >
                <ShieldCheck className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#1C2323]">
                  Core Service Scope
                </p>
                <p className="text-xs text-[#647676]">
                  Biostatistics · M&amp;E · Public Health Data Analytics
                </p>
              </div>
            </div>
          </article>

          {/* Card 3: Rooted in Lira, Northern Uganda */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#DCEAEA] bg-[#EFF6F6] p-6 transition-all duration-200 hover:border-[#0A8585]/40 hover:shadow-[0_12px_28px_rgba(10,133,133,0.08)]">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0A8585]">Location &amp; Reach</span>
                <MapPin className="h-5 w-5 text-[#0A8585]/75" strokeWidth={1.8} />
              </div>

              <h3 className="mt-3.5 font-display text-lg font-bold text-[#1C2323]">
                Lira, Northern Uganda
              </h3>

              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#455656]">
                Based in Lira, Northern Uganda, VitalStat Solutions collaborates directly with
                local, regional, and international health programs seeking dependable statistical
                design, M&amp;E support, and public health data analysis.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#DCEAEA]">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A8585]/12 text-[#0A8585] shrink-0"
                aria-hidden="true"
              >
                <Mail className="h-4 w-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-[#1C2323]">
                  Direct Contact
                </p>
                <a
                  href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                  className="block truncate text-xs text-[#0A8585] hover:underline"
                >
                  nixsonayena@gmail.com
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Pre-Footer Contact CTA Banner (scroll target #contact) */}
        <div id="contact" className="mt-20 sm:mt-24 scroll-mt-24">
          <div className="relative overflow-hidden rounded-[22px] border border-[#B2DADA] bg-gradient-to-br from-[#CBE8E8] via-[#B4DDDD] to-[#98CFCB] px-5 py-11 sm:px-12 sm:py-16 text-center shadow-[0_18px_44px_rgba(10,133,133,0.12)]">
            <div
              className="pointer-events-none absolute left-4 bottom-4 hidden sm:grid grid-cols-3 gap-1.5 opacity-35"
              aria-hidden="true"
            >
              <span className="h-4 w-4 bg-white/60" />
              <span className="h-4 w-4 bg-transparent" />
              <span className="h-4 w-4 bg-transparent" />
              <span className="h-4 w-4 bg-white/40" />
              <span className="h-4 w-4 bg-white/70" />
              <span className="h-4 w-4 bg-transparent" />
            </div>
            <div
              className="pointer-events-none absolute right-5 top-5 hidden sm:grid grid-cols-3 gap-1.5 opacity-35"
              aria-hidden="true"
            >
              <span className="h-4 w-4 bg-transparent" />
              <span className="h-4 w-4 bg-white/60" />
              <span className="h-4 w-4 bg-white/40" />
              <span className="h-4 w-4 bg-transparent" />
              <span className="h-4 w-4 bg-transparent" />
              <span className="h-4 w-4 bg-white/70" />
            </div>

            <div className="relative mx-auto max-w-[640px]">
              <h2
                className="font-display text-[26px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.18] tracking-[-0.02em] text-[#112626]"
                style={{ textWrap: 'balance' }}
              >
                Discuss Your Biostatistics, M&amp;E, or Health Analytics Needs Today
              </h2>
              <p className="mx-auto mt-4 max-w-[520px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#284D4D]">
                Reach out to VitalStat Solutions in Lira, Northern Uganda to discuss analytical
                support for your NGO or public health program.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0A8585] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(7,92,92,0.28)] transition-all duration-200 hover:bg-[#076868] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075C5C] focus-visible:ring-offset-2"
                >
                  <span>Email nixsonayena@gmail.com</span>
                  <Mail className="h-4 w-4" strokeWidth={2.2} />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenContactModal('Biostatistics')}
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#0A8585]/35 bg-white/80 px-6 py-3.5 text-[14.5px] font-semibold text-[#112626] backdrop-blur-xs transition-colors hover:bg-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075C5C] focus-visible:ring-offset-2"
                >
                  Send Inquiry Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
