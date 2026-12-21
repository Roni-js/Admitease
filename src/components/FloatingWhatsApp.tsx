import { MessageCircle } from 'lucide-react';

interface FloatingWhatsAppProps {
  onClick: () => void;
}

export function FloatingWhatsApp({ onClick }: FloatingWhatsAppProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Chat with an AdmitEase counsellor"
      className="fixed right-6 bottom-6 z-40 hidden items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 lg:inline-flex"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="whitespace-nowrap">Chat With Expert</span>
    </button>
  );
}
