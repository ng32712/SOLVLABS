import { Calendar, CheckCircle2, Layers, LayoutDashboard, ShieldCheck } from 'lucide-react';

/**
 * Native abstract fanned-interface showcase inspired by the user's attached portal
 * compositions — built strictly with generic structural blocks (no third-party logos,
 * no fabricated metrics, no invented client names).
 */
export function PortalShowcaseDeck() {
  return (
    <div
      aria-label="Illustrative abstract preview of custom portals, booking interfaces, and operational dashboards"
      className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-[#D8DFEC] bg-gradient-to-br from-[#EAF0FF] via-[#F8F9FC] to-[#E3F9F2] p-6 sm:p-10 lg:p-12"
    >
      {/* Decorative grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #CBD5E1 1px, transparent 1px), linear-gradient(to bottom, #CBD5E1 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <div className="relative z-10 text-center max-w-xl mx-auto mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#3568F5] mb-2">
          Illustrative interface layout · Not a client system
        </p>
        <h2 className="font-display font-bold text-[#101A2C] text-2xl sm:text-3xl tracking-[-0.025em]">
          Modular portals, dashboards, and scheduling views
        </h2>
      </div>

      {/* Layered Fanned Cards */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        {/* Left Tilted Workflow Card */}
        <div className="lg:col-span-3 rounded-2xl bg-white border-[1.5px] border-[#101A2C] p-4 shadow-[0_18px_36px_-22px_rgba(16,26,44,0.28)] lg:-rotate-3 lg:translate-y-4 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B5E]" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFD84D]" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#52D6B2]" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#101A2C] mb-3">
            <Layers className="w-3.5 h-3.5 text-[#3568F5]" aria-hidden="true" />
            <span>Workflow View</span>
          </div>
          <div className="space-y-2.5">
            <div className="rounded-xl bg-[#E3F9F2] p-2.5 flex items-center justify-between">
              <span className="h-2 w-16 rounded-full bg-[#101A2C]/70" />
              <CheckCircle2 className="w-3.5 h-3.5 text-[#101A2C]" aria-hidden="true" />
            </div>
            <div className="rounded-xl bg-[#FFF8DB] p-2.5 flex items-center justify-between">
              <span className="h-2 w-20 rounded-full bg-[#101A2C]/60" />
              <span className="w-3 h-3 rounded-full bg-[#FFD84D] border border-[#101A2C]" />
            </div>
            <div className="rounded-xl bg-[#EAF0FF] p-2.5 flex items-center justify-between">
              <span className="h-2 w-14 rounded-full bg-[#3568F5]" />
              <span className="w-3 h-3 rounded-full bg-[#3568F5]" />
            </div>
          </div>
        </div>

        {/* Center Main Portal Dashboard Window */}
        <div className="lg:col-span-6 rounded-3xl bg-white border-[1.75px] border-[#101A2C] overflow-hidden shadow-[0_26px_54px_-24px_rgba(16,26,44,0.32)] transition-transform duration-300 hover:-translate-y-1.5">
          {/* Browser Chrome */}
          <div className="bg-[#101A2C] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B5E]" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD84D]" aria-hidden="true" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#52D6B2]" aria-hidden="true" />
            </div>
            <div className="rounded-full bg-white/10 px-4 py-1 text-[11px] text-[#CBD5E1] font-medium">
              portal-example
            </div>
            <ShieldCheck className="w-4 h-4 text-[#52D6B2]" aria-hidden="true" />
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#3568F5] text-white flex items-center justify-center">
                  <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#101A2C]">
                    Operations Dashboard
                  </div>
                  <div className="text-[11px] text-[#667085]">
                    Illustrative layout structure
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-[#E3F9F2] text-[#101A2C] text-[11px] font-semibold px-3 py-1">
                Example UI
              </span>
            </div>

            {/* Abstract metric bars (no fake numbers) */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="rounded-2xl bg-[#EAF0FF] p-3">
                <div className="h-2 w-10 rounded-full bg-[#3568F5]/60 mb-3" />
                <div className="h-1.5 w-full rounded-full bg-[#3568F5]" />
              </div>
              <div className="rounded-2xl bg-[#FFEAE8] p-3">
                <div className="h-2 w-12 rounded-full bg-[#FF6B5E]/70 mb-3" />
                <div className="h-1.5 w-4/5 rounded-full bg-[#FF6B5E]" />
              </div>
              <div className="rounded-2xl bg-[#FFF8DB] p-3">
                <div className="h-2 w-11 rounded-full bg-[#101A2C]/40 mb-3" />
                <div className="h-1.5 w-3/4 rounded-full bg-[#FFD84D]" />
              </div>
            </div>

            {/* Abstract chart bars */}
            <div className="rounded-2xl border border-[#E4E8F0] bg-[#F8F9FC] p-4 flex items-end justify-between gap-2 h-28">
              {[38, 56, 44, 72, 62, 86, 68, 94].map((height, i) => (
                <div
                  key={i}
                  style={{ height: `${height}%` }}
                  className={`flex-1 rounded-t-lg transition-transform duration-300 hover:scale-y-105 origin-bottom ${
                    i % 4 === 0
                      ? 'bg-[#3568F5]'
                      : i % 4 === 1
                      ? 'bg-[#52D6B2]'
                      : i % 4 === 2
                      ? 'bg-[#FFD84D]'
                      : 'bg-[#FF6B5E]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Tilted Scheduling Card */}
        <div className="lg:col-span-3 rounded-2xl bg-[#101A2C] text-white border-[1.5px] border-[#101A2C] p-4 shadow-[0_18px_36px_-22px_rgba(16,26,44,0.45)] lg:rotate-3 lg:translate-y-4 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-bold">
              <Calendar className="w-3.5 h-3.5 text-[#FFD84D]" aria-hidden="true" />
              <span>Booking Grid</span>
            </div>
            <span className="rounded-full bg-[#FFD84D] text-[#101A2C] text-[10px] font-bold px-2 py-0.5">
              Slot UI
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-3">
            {Array.from({ length: 21 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-4 rounded-[4px] ${
                  idx === 9
                    ? 'bg-[#FFD84D]'
                    : idx === 12
                    ? 'bg-[#52D6B2]'
                    : idx === 16
                    ? 'bg-[#FF6B5E]'
                    : 'bg-white/15'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-1.5">
            <span className="flex-1 h-6 rounded-full bg-[#3568F5]" />
            <span className="flex-1 h-6 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}
