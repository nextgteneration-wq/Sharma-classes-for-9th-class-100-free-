import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChapterVisualAid } from '../components/InteractiveVisuals';
import { VisualAidId } from '../types/curriculum';

const VISUAL_CATALOG: { id: VisualAidId; subject: string; titleEn: string; titleHi: string }[] = [
  { id: 'science-cell-compare', subject: 'Biology', titleEn: 'Plant vs Animal Cell (Labelled Diagram)', titleHi: 'पादप बनाम जंतु कोशिका (नामांकित चित्र)' },
  { id: 'math-geometry-solids', subject: 'Mathematics', titleEn: '3D Geometry Solids & Formula Calculator', titleHi: '3D ज्यामिति ठोस एवं सूत्र कैलकुलेटर' },
  { id: 'sst-india-relief', subject: 'Geography', titleEn: 'Physical Features of India Interactive Map', titleHi: 'भारत का भौतिक मानचित्र (इंटरैक्टिव)' },
  { id: 'science-atom-bohr', subject: 'Chemistry', titleEn: 'Bohr Atomic Model & Electron Shells (Z=1–20)', titleHi: 'बोर परमाणु मॉडल एवं इलेक्ट्रॉन कोश' },
  { id: 'science-motion-graph', subject: 'Physics', titleEn: 'Velocity–Time Graph & Equations of Motion', titleHi: 'वेग–समय ग्राफ एवं गति समीकरण सिम्युलेटर' },
  { id: 'science-human-tissues', subject: 'Biology', titleEn: 'Human & Animal Tissues Cross-Sections', titleHi: 'मानव एवं जंतु ऊतक संरचना' },
  { id: 'math-circle-theorems', subject: 'Mathematics', titleEn: 'Circle Theorem 9.7 Central vs Inscribed Angle', titleHi: 'वृत्त प्रमेय 9.7 (केंद्रीय बनाम परिधि कोण)' },
  { id: 'math-number-line', subject: 'Mathematics', titleEn: 'Irrational Numbers (√2, √3, √5) on Number Line', titleHi: 'संख्या रेखा पर अपरिमेय संख्याएँ' },
  { id: 'math-triangle-congruence', subject: 'Mathematics', titleEn: 'Triangle Congruence Criteria (SAS, ASA, SSS, RHS)', titleHi: 'त्रिभुज सर्वांगसमता कसौटियाँ' },
  { id: 'sst-french-revolution', subject: 'History', titleEn: 'French Society: The Three Estates Structure', titleHi: 'फ्रांसीसी समाज: तीन एस्टेट संरचना' },
  { id: 'sst-palampur-flow', subject: 'Economics', titleEn: 'Village Palampur: Four Factors of Production', titleHi: 'पालमपुर गाँव: उत्पादन के चार कारक' },
  { id: 'it-computer-architecture', subject: 'IT / Computer', titleEn: 'Computer CPU Architecture (ALU, CU, Memory)', titleHi: 'कंप्यूटर संरचना आरेख (CPU, ALU, मेमोरी)' },
];

export const VisualLabPage: React.FC = () => {
  const { lang, setLang } = useApp();
  const [selectedId, setSelectedId] = useState<VisualAidId>('science-cell-compare');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {lang === 'hi' ? 'इंटरैक्टिव विज़ुअल लर्निंग लैब — चित्र, मानचित्र व मॉडल' : 'Interactive Visual Lab — Diagrams, Maps & Models'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            {lang === 'hi'
              ? '3D ज्यामिति मॉडल, नामांकित जीवविज्ञान चित्र, भारत का भौतिक मानचित्र, परमाणु मॉडल और भौतिकी ग्राफ का अभ्यास करें।'
              : 'Explore high-clarity Class 9 diagrams, 3D mensuration calculators, interactive Bohr atomic shells, kinematics graphs, and physical relief maps.'}
          </p>
        </div>

        <div className="inline-flex p-0.5 bg-slate-200/80 rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
              lang === 'en' ? 'bg-white text-blue-700' : 'text-slate-600'
            }`}
          >
            English Labels
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
              lang === 'hi' ? 'bg-white text-orange-700' : 'text-slate-600'
            }`}
          >
            हिन्दी लेबल
          </button>
        </div>
      </div>

      {/* Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {VISUAL_CATALOG.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`text-left p-4 rounded-xl border transition-all ${
              selectedId === item.id
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300'
            }`}
          >
            <p className={`text-xs font-semibold ${selectedId === item.id ? 'text-blue-100' : 'text-slate-500'}`}>
              {item.subject}
            </p>
            <p className="font-display text-sm font-bold mt-1 leading-snug">
              {lang === 'hi' ? item.titleHi : item.titleEn}
            </p>
          </button>
        ))}
      </div>

      {/* Active Interactive Stage */}
      <div className="pt-2">
        <ChapterVisualAid visualAidId={selectedId} lang={lang} />
      </div>
    </div>
  );
};
