import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface MediaImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function MediaImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  fetchPriority = 'auto',
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#101C46] via-[#1B2F70] to-[#4361EE] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="mb-3 h-8 w-8 text-[#FFC857]" strokeWidth={1.6} />
        {fallbackTitle && (
          <span className="font-display text-sm font-semibold tracking-tight text-white/95">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
