import { useCallback, useEffect, useState } from 'react';
import { Language } from '../types/curriculum';

type SpeechListener = (state: { speakingId: string | null; rate: number }) => void;

const listeners = new Set<SpeechListener>();
let activeSpeakingId: string | null = null;
let currentRate = 1;
let utteranceQueue: string[] = [];
let queueLang: Language = 'en';

function notifyListeners() {
  for (const fn of listeners) {
    fn({ speakingId: activeSpeakingId, rate: currentRate });
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickBestVoice(lang: Language): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  if (lang === 'hi') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'hi-in') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      voices.find((v) => v.name.toLowerCase().includes('hindi')) ||
      null
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

function splitIntoChunks(rawText: string, maxLength = 220): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLength) return [cleaned];

  const sentences = cleaned.split(/(?<=[।.!?])\s+/);
  const chunks: string[] = [];
  let buffer = '';

  for (const sentence of sentences) {
    if ((buffer + ' ' + sentence).trim().length <= maxLength) {
      buffer = (buffer + ' ' + sentence).trim();
    } else {
      if (buffer) chunks.push(buffer);
      if (sentence.length <= maxLength) {
        buffer = sentence;
      } else {
        const words = sentence.split(' ');
        let part = '';
        for (const w of words) {
          if ((part + ' ' + w).trim().length <= maxLength) {
            part = (part + ' ' + w).trim();
          } else {
            if (part) chunks.push(part);
            part = w;
          }
        }
        buffer = part;
      }
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

function speakNextChunk(id: string) {
  if (!isSpeechSupported() || activeSpeakingId !== id) return;
  const nextText = utteranceQueue.shift();
  if (!nextText) {
    activeSpeakingId = null;
    notifyListeners();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(nextText);
  utterance.lang = queueLang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.rate = currentRate;

  const voice = pickBestVoice(queueLang);
  if (voice) utterance.voice = voice;

  utterance.onend = () => {
    if (activeSpeakingId === id) {
      speakNextChunk(id);
    }
  };

  utterance.onerror = () => {
    if (activeSpeakingId === id) {
      activeSpeakingId = null;
      utteranceQueue = [];
      notifyListeners();
    }
  };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  activeSpeakingId = null;
  utteranceQueue = [];
  window.speechSynthesis.cancel();
  notifyListeners();
}

export function setSpeechRate(rate: number): void {
  currentRate = rate;
  notifyListeners();
}

export function speakText(text: string, lang: Language, id: string): void {
  if (!isSpeechSupported()) return;

  // Toggle off if clicking the currently active speaker button
  if (activeSpeakingId === id) {
    stopSpeech();
    return;
  }

  window.speechSynthesis.cancel();
  const chunks = splitIntoChunks(text);
  if (chunks.length === 0) {
    activeSpeakingId = null;
    notifyListeners();
    return;
  }

  activeSpeakingId = id;
  queueLang = lang;
  utteranceQueue = chunks;
  notifyListeners();
  speakNextChunk(id);
}

export function useSpeechReader() {
  const [state, setState] = useState<{ speakingId: string | null; rate: number }>({
    speakingId: activeSpeakingId,
    rate: currentRate,
  });

  useEffect(() => {
    const listener: SpeechListener = (next) => setState(next);
    listeners.add(listener);

    // Preload browser voices when available
    if (isSpeechSupported()) {
      window.speechSynthesis.getVoices();
      const handleVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', handleVoices);
      return () => {
        listeners.delete(listener);
        window.speechSynthesis.removeEventListener?.('voiceschanged', handleVoices);
      };
    }

    return () => {
      listeners.delete(listener);
    };
  }, []);

  const speak = useCallback((text: string, lang: Language, id: string) => {
    speakText(text, lang, id);
  }, []);

  const stop = useCallback(() => {
    stopSpeech();
  }, []);

  const changeRate = useCallback((rate: number) => {
    setSpeechRate(rate);
  }, []);

  return {
    supported: isSpeechSupported(),
    speakingId: state.speakingId,
    isSpeaking: state.speakingId !== null,
    rate: state.rate,
    speak,
    stop,
    setRate: changeRate,
  };
}
