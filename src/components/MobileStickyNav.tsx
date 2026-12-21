import { BookOpen, Home, MessageCircle, Send } from 'lucide-react';

interface MobileStickyNavProps {
  onWhatsAppClick: () => void;
  onApplyClick: () => void;
}

export function MobileStickyNav({ onWhatsAppClick, onApplyClick }: MobileStickyNavProps) {
  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="grid h-14 grid-cols-4 items-center">
        <a
          href="#home"
          className="flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-700 hover:text-[#4361EE]"
        >
          <Home className="h-4 w-4" />
          <span>Home</span>
        </a>
        <a
          href="#courses"
          className="flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-700 hover:text-[#4361EE]"
        >
          <BookOpen className="h-4 w-4" />
          <span>Courses</span>
        </a>
        <button
          type="button"
          onClick={onWhatsAppClick}
          className="flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-emerald-700 hover:text-emerald-800"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={onApplyClick}
          className="flex h-full flex-col items-center justify-center gap-0.5 bg-[#101C46] text-[11px] font-semibold text-[#FFC857]"
        >
          <Send className="h-4 w-4" />
          <span>Apply Now</span>
        </button>
      </div>
    </nav>
  );
}
