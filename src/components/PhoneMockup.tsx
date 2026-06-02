import { useRef, useState, useEffect, type ReactNode } from 'react';
import { Icon } from '@yahoo/uds';
import { ChevronDown } from '@yahoo/uds-icons';

interface PhoneMockupProps {
  children: ReactNode;
  showGoToEnd?: boolean;
  screenKey?: string;
}

export function PhoneMockup({ children, showGoToEnd = false, screenKey }: PhoneMockupProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (el.scrollTop > 20) {
        setShowScrollHint(false);
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setShowScrollHint(true);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [screenKey]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#e8e8ed] flex items-center justify-center py-10 px-8">
      <div className="relative">
        {/* Phone frame */}
        <div
          className="relative bg-[#1d1d1f] rounded-[54px] p-[12px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25),0_30px_60px_-30px_rgba(0,0,0,0.3)]"
          style={{ width: 417, height: 868 }}
        >
          {/* Side buttons — left */}
          <div className="absolute left-[-2px] top-[140px] w-[3px] h-[32px] bg-[#2a2a2c] rounded-l-sm" />
          <div className="absolute left-[-2px] top-[190px] w-[3px] h-[56px] bg-[#2a2a2c] rounded-l-sm" />
          <div className="absolute left-[-2px] top-[258px] w-[3px] h-[56px] bg-[#2a2a2c] rounded-l-sm" />

          {/* Side button — right */}
          <div className="absolute right-[-2px] top-[210px] w-[3px] h-[72px] bg-[#2a2a2c] rounded-r-sm" />

          {/* Screen area */}
          <div className="relative bg-white rounded-[42px] overflow-hidden" style={{ width: 393, height: 844 }}>
            {/* Dynamic Island */}
            <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[126px] h-[36px] bg-[#1d1d1f] rounded-full z-20" />

            {/* Status bar area */}
            <div className="h-[59px] shrink-0" />

            {/* Scrollable content */}
            <div ref={scrollRef} className="overflow-y-auto overflow-x-hidden no-hover" style={{ height: 785 }}>
              {children}
            </div>

            {/* Scroll-to-bottom hint overlay */}
            {showGoToEnd && showScrollHint && (
              <div className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center justify-end pointer-events-none pb-[40px]">
                {/* Gradient fade to edge */}
                <div className="absolute bottom-0 left-0 right-0 h-[160px] bg-gradient-to-t from-white via-white/90 to-transparent" />
                {/* Button */}
                <button
                  onClick={scrollToBottom}
                  className="relative pointer-events-auto bg-[#1d1d1f] text-white text-xs font-medium pl-4 pr-3 py-2 rounded-full shadow-lg hover:bg-[#333] transition-colors flex items-center gap-1.5"
                >
                  Go to end
                  <Icon name={ChevronDown} size="xs" className="!text-white" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Home indicator */}
            <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-[#1d1d1f] rounded-full z-40" />
          </div>
        </div>
      </div>
    </div>
  );
}
