import type { ReactNode } from 'react';
import { Signal, Wifi, BatteryFull } from 'lucide-react';

interface PhoneFrameProps {
  title: string;
  children: ReactNode;
}

export function PhoneFrame({ title, children }: PhoneFrameProps) {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="rounded-[2.6rem] border border-slate-300 bg-midnight p-2.5 shadow-brand">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-[#F4F6FB]">
          {/* status bar */}
          <div className="flex items-center justify-between bg-midnight px-6 pb-3 pt-2.5 text-[11px] font-semibold text-white">
            <span>09:41</span>
            <span className="absolute left-1/2 top-1.5 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-1.5">
              <Signal size={13} />
              <Wifi size={13} />
              <BatteryFull size={15} />
            </span>
          </div>
          {/* app title bar */}
          <div className="bg-midnight px-5 pb-4 text-white">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-electric">AURION</p>
            <h2 className="font-display text-lg font-semibold">{title}</h2>
          </div>
          {/* scrollable content */}
          <div className="h-[560px] overflow-y-auto px-4 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
