import React from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Language } from '../types/curriculum';
import { useSpeechReader } from '../lib/speech';

interface SpeakButtonProps {
  id: string;
  text: string;
  lang: Language;
  label?: string;
  compact?: boolean;
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  id,
  text,
  lang,
  label,
  compact = false,
  className = '',
}) => {
  const { supported, speakingId, speak } = useSpeechReader();

  if (!supported) return null;

  const isActive = speakingId === id;
  const defaultLabel = isActive
    ? lang === 'hi'
      ? 'रोकें'
      : 'Stop'
    : label || (lang === 'hi' ? 'सुनें' : 'Listen');

  return (
    <button
      type="button"
      onClick={() => speak(text, lang, id)}
      aria-label={isActive ? 'Stop speaking' : `Read aloud in ${lang === 'hi' ? 'Hindi' : 'English'}`}
      aria-pressed={isActive}
      className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 print:hidden ${
        compact ? 'px-2.5 py-1.5 text-xs min-h-[34px]' : 'px-3 py-2 text-xs sm:text-sm min-h-[40px]'
      } ${
        isActive
          ? 'bg-orange-50 border-orange-300 text-orange-700 hover:bg-orange-100'
          : 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700'
      } ${className}`}
    >
      {isActive ? (
        <Square className="w-3.5 h-3.5 fill-current shrink-0" />
      ) : (
        <Volume2 className="w-4 h-4 text-blue-600 shrink-0" />
      )}
      <span>{defaultLabel}</span>
    </button>
  );
};
