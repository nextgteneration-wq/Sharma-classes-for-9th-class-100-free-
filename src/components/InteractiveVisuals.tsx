import React, { useState } from 'react';
import {
  CELL_IMAGE_PATH,
  GEOMETRY_IMAGE_PATH,
  INDIA_MAP_IMAGE_PATH,
  TISSUES_IMAGE_PATH,
} from '../data/curriculumIndex';
import { Language, MindMapData, VisualAidId } from '../types/curriculum';

/* =========================================================
   1. UNIVERSAL VISUAL MIND MAP COMPONENT
   ========================================================= */
export const MindMapDiagram: React.FC<{ data: MindMapData; lang: Language }> = ({ data, lang }) => {
  const colorMap = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', title: 'text-blue-800', dot: 'bg-blue-600' },
    green: { bg: 'bg-emerald-50', border: 'border-emerald-200', title: 'text-emerald-800', dot: 'bg-emerald-600' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', title: 'text-orange-800', dot: 'bg-orange-600' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', title: 'text-purple-800', dot: 'bg-purple-600' },
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col items-center">
        <div className="px-6 py-3 rounded-xl bg-slate-900 text-white font-display font-bold text-base sm:text-lg text-center">
          {data.center[lang]}
        </div>
        <div className="w-px h-6 bg-slate-300" aria-hidden="true" />
        <div className="w-full max-w-3xl h-px bg-slate-300 hidden sm:block" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {data.branches.map((branch, idx) => {
          const style = colorMap[branch.color];
          return (
            <div key={idx} className={`${style.bg} border ${style.border} rounded-xl p-4`}>
              <h4 className={`font-display font-bold text-sm ${style.title} mb-2`}>
                {branch.label[lang]}
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {branch.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-slate-400 select-none">→</span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================
   2. INTERACTIVE BOHR ATOM SIMULATOR (Chemistry Ch 4)
   ========================================================= */
const ELEMENTS_1_TO_20 = [
  { z: 1, sym: 'H', nameEn: 'Hydrogen', nameHi: 'हाइड्रोजन', shells: [1], valency: 1 },
  { z: 2, sym: 'He', nameEn: 'Helium', nameHi: 'हीलियम', shells: [2], valency: 0 },
  { z: 3, sym: 'Li', nameEn: 'Lithium', nameHi: 'लिथियम', shells: [2, 1], valency: 1 },
  { z: 6, sym: 'C', nameEn: 'Carbon', nameHi: 'कार्बन', shells: [2, 4], valency: 4 },
  { z: 7, sym: 'N', nameEn: 'Nitrogen', nameHi: 'नाइट्रोजन', shells: [2, 5], valency: 3 },
  { z: 8, sym: 'O', nameEn: 'Oxygen', nameHi: 'ऑक्सीजन', shells: [2, 6], valency: 2 },
  { z: 10, sym: 'Ne', nameEn: 'Neon', nameHi: 'नियॉन', shells: [2, 8], valency: 0 },
  { z: 11, sym: 'Na', nameEn: 'Sodium', nameHi: 'सोडियम', shells: [2, 8, 1], valency: 1 },
  { z: 12, sym: 'Mg', nameEn: 'Magnesium', nameHi: 'मैग्नीशियम', shells: [2, 8, 2], valency: 2 },
  { z: 17, sym: 'Cl', nameEn: 'Chlorine', nameHi: 'क्लोरीन', shells: [2, 8, 7], valency: 1 },
  { z: 18, sym: 'Ar', nameEn: 'Argon', nameHi: 'आर्गन', shells: [2, 8, 8], valency: 0 },
  { z: 20, sym: 'Ca', nameEn: 'Calcium', nameHi: 'कैल्शियम', shells: [2, 8, 8, 2], valency: 2 },
];

const BohrAtomVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedIdx, setSelectedIdx] = useState(7); // Sodium default
  const el = ELEMENTS_1_TO_20[selectedIdx];
  const shellNames = ['K', 'L', 'M', 'N'];
  const shellRadii = [44, 72, 100, 126];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-6 flex flex-col items-center">
        <svg viewBox="0 0 280 280" className="w-full max-w-[280px] h-auto" role="img" aria-label={`Bohr model of ${el.nameEn}`}>
          {/* Nucleus */}
          <circle cx="140" cy="140" r="22" fill="#7C3AED" />
          <text x="140" y="138" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">
            {el.sym}
          </text>
          <text x="140" y="152" textAnchor="middle" fill="#E9D5FF" fontSize="9">
            +{el.z}p
          </text>

          {/* Electron Shells */}
          {el.shells.map((count, sIdx) => {
            const r = shellRadii[sIdx];
            const pts = Array.from({ length: count }, (_, i) => {
              const angle = (2 * Math.PI * i) / count - Math.PI / 2;
              return { x: 140 + r * Math.cos(angle), y: 140 + r * Math.sin(angle) };
            });
            return (
              <g key={sIdx}>
                <circle cx="140" cy="140" r={r} fill="none" stroke="#94A3B8" strokeWidth="1.25" strokeDasharray="4 3" />
                <text x={140 + r + 5} y="143" fontSize="9" fill="#64748B" fontWeight="600">
                  {shellNames[sIdx]}
                </text>
                {pts.map((pt, pIdx) => (
                  <circle key={pIdx} cx={pt.x} cy={pt.y} r="5.5" fill={sIdx === el.shells.length - 1 ? '#EA580C' : '#2563EB'} stroke="#ffffff" strokeWidth="1.5" />
                ))}
              </g>
            );
          })}
        </svg>
        <p className="text-xs text-slate-500 mt-2">
          {lang === 'hi'
            ? 'नारंगी बिंदु = संयोजी (बाहरी) इलेक्ट्रॉन · नीले बिंदु = आंतरिक इलेक्ट्रॉन'
            : 'Orange dots = Valence (outermost) electrons · Blue dots = Inner shell electrons'}
        </p>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <div>
          <h4 className="font-display text-lg font-bold text-slate-900">
            {lang === 'hi' ? `${el.nameHi} (${el.sym}) — परमाणु संख्या ${el.z}` : `${el.nameEn} (${el.sym}) — Atomic Number Z = ${el.z}`}
          </h4>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'hi' ? 'किसी तत्व पर क्लिक करके बोर कोश विन्यास और संयोजकता देखें:' : 'Select an element below to inspect live Bohr shell distribution and valency:'}
          </p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {ELEMENTS_1_TO_20.map((item, idx) => (
            <button
              key={item.z}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors tabular-nums ${
                idx === selectedIdx
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-purple-400'
              }`}
            >
              {item.z} {item.sym}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200">
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'विन्यास (K,L,M,N)' : 'Config (K,L,M,N)'}</p>
            <p className="font-mono text-base font-semibold text-slate-900 tabular-nums mt-0.5">{el.shells.join(', ')}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'संयोजकता' : 'Valency'}</p>
            <p className="font-mono text-base font-semibold text-orange-600 tabular-nums mt-0.5">{el.valency}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'प्रकार' : 'Stability'}</p>
            <p className="text-sm font-semibold text-emerald-700 mt-0.5">
              {el.valency === 0
                ? lang === 'hi' ? 'अक्रिय गैस' : 'Noble Gas'
                : lang === 'hi' ? 'अभिक्रियाशील' : 'Reactive'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   3. INTERACTIVE VELOCITY-TIME GRAPH SIMULATOR (Physics Ch 7)
   ========================================================= */
const MotionGraphVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [u, setU] = useState(4);
  const [a, setA] = useState(2);
  const [t, setT] = useState(6);

  const v = u + a * t;
  const s = u * t + 0.5 * a * t * t;

  const maxV = Math.max(30, v + 4);
  const x0 = 42;
  const y0 = 175;
  const plotW = 240;
  const plotH = 140;

  const xEnd = x0 + (t / 10) * plotW;
  const yStart = y0 - (u / maxV) * plotH;
  const yEnd = y0 - (v / maxV) * plotH;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-7">
        <svg viewBox="0 0 320 210" className="w-full h-auto bg-white border border-slate-200 rounded-lg" role="img" aria-label="Velocity-Time Graph">
          {/* Grid lines */}
          <line x1={x0} y1={25} x2={x0} y2={y0} stroke="#334155" strokeWidth="1.5" />
          <line x1={x0} y1={y0} x2={300} y2={y0} stroke="#334155" strokeWidth="1.5" />
          {/* Shaded Displacement Area */}
          <polygon
            points={`${x0},${y0} ${x0},${yStart} ${xEnd},${yEnd} ${xEnd},${y0}`}
            fill="rgba(37, 99, 235, 0.14)"
          />
          {/* Velocity Line */}
          <line x1={x0} y1={yStart} x2={xEnd} y2={yEnd} stroke="#2563EB" strokeWidth="3" />
          <line x1={x0} y1={yStart} x2={xEnd} y2={yStart} stroke="#059669" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1={xEnd} y1={yEnd} x2={xEnd} y2={y0} stroke="#EA580C" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Points */}
          <circle cx={x0} cy={yStart} r="4.5" fill="#059669" />
          <circle cx={xEnd} cy={yEnd} r="4.5" fill="#EA580C" />
          {/* Labels */}
          <text x="12" y="105" fontSize="10" fill="#475569" transform="rotate(-90 12 105)" textAnchor="middle">
            {lang === 'hi' ? 'वेग v (m/s)' : 'Velocity v (m/s)'}
          </text>
          <text x="170" y="198" fontSize="10" fill="#475569" textAnchor="middle">
            {lang === 'hi' ? 'समय t (सेकंड)' : 'Time t (seconds)'}
          </text>
          <text x={x0 + 6} y={yStart - 6} fontSize="10" fill="#059669" fontWeight="600">
            u = {u}
          </text>
          <text x={Math.min(xEnd - 10, 245)} y={Math.max(yEnd - 8, 20)} fontSize="10" fill="#EA580C" fontWeight="600">
            v = {v}
          </text>
          <text x={(x0 + xEnd) / 2} y={(y0 + Math.max(yStart, yEnd)) / 2 + 8} fontSize="10" fill="#1D4ED8" fontWeight="600" textAnchor="middle">
            s = {s.toFixed(1)} m
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <h4 className="font-display text-base font-bold text-slate-900">
          {lang === 'hi' ? 'इंटरैक्टिव वेग–समय (v–t) ग्राफ प्रयोगशाला' : 'Interactive Velocity–Time Graph Simulator'}
        </h4>

        <div className="space-y-3">
          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <span>{lang === 'hi' ? 'प्रारंभिक वेग (u)' : 'Initial Velocity (u)'}</span>
              <span className="font-mono tabular-nums text-emerald-700">{u} m/s</span>
            </div>
            <input type="range" min={0} max={12} value={u} onChange={(e) => setU(Number(e.target.value))} className="w-full accent-emerald-600" />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <span>{lang === 'hi' ? 'त्वरण (a)' : 'Acceleration (a)'}</span>
              <span className="font-mono tabular-nums text-blue-700">{a} m/s²</span>
            </div>
            <input type="range" min={0} max={5} step={0.5} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-blue-600" />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <span>{lang === 'hi' ? 'समय (t)' : 'Time (t)'}</span>
              <span className="font-mono tabular-nums text-orange-700">{t} s</span>
            </div>
            <input type="range" min={1} max={10} value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full accent-orange-600" />
          </label>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs font-mono tabular-nums text-slate-800">
          <p>1) v = u + at = {u} + ({a}×{t}) = <strong>{v} m/s</strong></p>
          <p>2) s = ut + ½at² = <strong>{s.toFixed(1)} m</strong> ({lang === 'hi' ? 'छायांकित क्षेत्रफल' : 'Shaded Area'})</p>
          <p>3) v² − u² = 2as = <strong>{(v * v - u * u).toFixed(1)} m²/s²</strong></p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   4. INTERACTIVE 3D GEOMETRY SOLIDS + FORMULA CALCULATOR
   ========================================================= */
const GeometrySolidsVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [shape, setShape] = useState<'cone' | 'sphere' | 'hemisphere' | 'cylinder'>('cone');
  const [r, setR] = useState(7);
  const [h, setH] = useState(24);
  const pi = 22 / 7;

  const l = Math.sqrt(r * r + h * h);
  const metrics = {
    cone: {
      csa: pi * r * l,
      tsa: pi * r * (l + r),
      vol: (1 / 3) * pi * r * r * h,
      formula: 'CSA = πrl | TSA = πr(l+r) | V = ⅓πr²h',
    },
    sphere: {
      csa: 4 * pi * r * r,
      tsa: 4 * pi * r * r,
      vol: (4 / 3) * pi * r * r * r,
      formula: 'SA = 4πr² | V = (4/3)πr³',
    },
    hemisphere: {
      csa: 2 * pi * r * r,
      tsa: 3 * pi * r * r,
      vol: (2 / 3) * pi * r * r * r,
      formula: 'CSA = 2πr² | TSA = 3πr² | V = (2/3)πr³',
    },
    cylinder: {
      csa: 2 * pi * r * h,
      tsa: 2 * pi * r * (h + r),
      vol: pi * r * r * h,
      formula: 'CSA = 2πrh | TSA = 2πr(h+r) | V = πr²h',
    },
  }[shape];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 bg-white flex flex-col">
        <img
          src={GEOMETRY_IMAGE_PATH}
          alt="Class 9 3D Geometry Solids: Cone, Sphere, Hemisphere, Cylinder"
          referrerPolicy="no-referrer"
          className="w-full h-60 sm:h-full object-cover"
        />
      </div>

      <div className="lg:col-span-6 space-y-4">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? '3D ठोस क्षेत्रफल एवं आयतन कैलकुलेटर (π = 22/7)' : '3D Solids Surface Area & Volume Explorer (π = 22/7)'}
        </h4>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'cone', en: 'Cone', hi: 'शंकु' },
              { id: 'sphere', en: 'Sphere', hi: 'गोला' },
              { id: 'hemisphere', en: 'Hemisphere', hi: 'अर्धगोला' },
              { id: 'cylinder', en: 'Cylinder', hi: 'बेलन' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setShape(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                shape === item.id
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
              }`}
            >
              {lang === 'hi' ? item.hi : item.en}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <label className="block">
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <span>{lang === 'hi' ? 'त्रिज्या (r)' : 'Radius (r)'}</span>
              <span className="font-mono tabular-nums text-blue-700">{r} cm</span>
            </div>
            <input type="range" min={1} max={28} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-blue-600" />
          </label>

          {(shape === 'cone' || shape === 'cylinder') && (
            <label className="block">
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>{lang === 'hi' ? 'ऊँचाई (h)' : 'Height (h)'}</span>
                <span className="font-mono tabular-nums text-orange-700">{h} cm</span>
              </div>
              <input type="range" min={1} max={30} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-orange-600" />
            </label>
          )}
        </div>

        <p className="font-mono text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-3 py-2">
          {metrics.formula}
          {shape === 'cone' ? ` | l = ${l.toFixed(2)} cm` : ''}
        </p>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'वक्र पृष्ठ (CSA)' : 'Curved SA'}</p>
            <p className="font-mono text-sm font-bold text-blue-700 tabular-nums mt-0.5">{metrics.csa.toFixed(1)} cm²</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'कुल पृष्ठ (TSA)' : 'Total SA'}</p>
            <p className="font-mono text-sm font-bold text-purple-700 tabular-nums mt-0.5">{metrics.tsa.toFixed(1)} cm²</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'आयतन (Vol)' : 'Volume'}</p>
            <p className="font-mono text-sm font-bold text-emerald-700 tabular-nums mt-0.5">{metrics.vol.toFixed(1)} cm³</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   5. INTERACTIVE LABELLED PLANT & ANIMAL CELL DIAGRAM
   ========================================================= */
const CELL_HOTSPOTS = [
  { id: 'wall', x: '11%', y: '18%', en: 'Cell Wall (Plant Only)', hi: 'कोशिका भित्ति (केवल पादप)', descEn: 'Rigid cellulose outer layer giving plant cells structural strength and preventing bursting in hypotonic water.', descHi: 'सेलुलोज़ की बनी दृढ़ बाहरी परत जो पादप कोशिका को निश्चित आकार और यांत्रिक सहारा देती है।' },
  { id: 'vacuole', x: '23%', y: '53%', en: 'Large Central Vacuole', hi: 'बड़ी केंद्रीय रसधानी', descEn: 'Occupies 50–90% of plant cell volume; stores cell sap, sugars, amino acids and maintains turgidity.', descHi: 'पादप कोशिका का 50–90% आयतन घेरती है; कोशिका रस संग्रहीत करती है व स्फीति बनाए रखती है।' },
  { id: 'chloroplast', x: '19%', y: '22%', en: 'Chloroplast (Plastid)', hi: 'क्लोरोप्लास्ट (हरितलवक)', descEn: 'Contains green chlorophyll pigment to perform photosynthesis; contains its own circular DNA.', descHi: 'हरे क्लोरोफिल वर्णक द्वारा प्रकाश संश्लेषण करता है; इसमें अपना DNA होता है।' },
  { id: 'nucleus', x: '75%', y: '47%', en: 'Nucleus & Chromatin', hi: 'केंद्रक एवं क्रोमैटिन', descEn: 'Control centre of both plant & animal cells; houses DNA chromosomes regulating cellular reproduction.', descHi: 'कोशिका का नियंत्रण केंद्र; इसमें DNA गुणसूत्र होते हैं जो आनुवंशिक गुणों को नियंत्रित करते हैं।' },
  { id: 'mito', x: '84%', y: '27%', en: 'Mitochondria (ATP)', hi: 'माइटोकॉन्ड्रिया (बिजलीघर)', descEn: 'Powerhouse of the cell; releases energy as ATP via cellular respiration across folded cristae.', descHi: 'कोशिका का बिजलीघर; कोशिकीय श्वसन द्वारा ATP के रूप में ऊर्जा उत्पन्न करता है।' },
  { id: 'golgi', x: '83%', y: '69%', en: 'Golgi Apparatus', hi: 'गॉल्जी उपकरण', descEn: 'Modifies, packages, and dispatches ER proteins and synthesizes lysosomes.', descHi: 'ER से बने पदार्थों की पैकेजिंग व स्थानांतरण करता है तथा लाइसोसोम का निर्माण करता है।' },
];

const CellInteractiveDiagram: React.FC<{ lang: Language }> = ({ lang }) => {
  const [activeId, setActiveId] = useState('nucleus');
  const active = CELL_HOTSPOTS.find((h) => h.id === activeId) || CELL_HOTSPOTS[0];

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'पादप कोशिका (बाएँ) बनाम जंतु कोशिका (दाएँ) — क्लिक करके भाग जानें' : 'Plant Cell (Left) vs Animal Cell (Right) — Interactive Labelled Diagram'}
        </h4>
        <span className="text-xs text-slate-500">
          {lang === 'hi' ? 'नंबर वाले पिन पर क्लिक करें' : 'Click any numbered pin to inspect organelle'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 relative bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={CELL_IMAGE_PATH}
            alt="Plant Cell and Animal Cell labelled cross-section"
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
          {CELL_HOTSPOTS.map((spot, idx) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              style={{ left: spot.x, top: spot.y }}
              aria-label={lang === 'hi' ? spot.hi : spot.en}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center border-2 border-white shadow-md transition-transform ${
                activeId === spot.id
                  ? 'bg-orange-600 text-white scale-115 ring-4 ring-orange-200'
                  : 'bg-slate-900/90 text-white hover:bg-blue-600'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-emerald-700">
              {lang === 'hi' ? 'चयनित कोशिकांग' : 'Selected Organelle'}
            </p>
            <h5 className="font-display text-base font-bold text-slate-900 mt-1">
              {lang === 'hi' ? active.hi : active.en}
            </h5>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {lang === 'hi' ? active.descHi : active.descEn}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {CELL_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(spot.id)}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  activeId === spot.id
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="font-mono font-bold mr-2">{idx + 1}.</span>
                {lang === 'hi' ? spot.hi : spot.en}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   6. INTERACTIVE INDIA PHYSICAL RELIEF MAP (Geography Ch 2)
   ========================================================= */
const INDIA_PINS = [
  { id: 'himalayas', x: '49%', y: '18%', en: 'The Himalayan Mountains', hi: 'हिमालय पर्वत श्रृंखला', infoEn: 'Young fold mountains spanning 2,400 km with three parallel ranges: Himadri, Himachal, and Shiwaliks. Highest Indian peak: Kanchenjunga (8,598 m).', infoHi: '2,400 km लंबी युवा वलित पर्वत श्रृंखला (हिमाद्रि, हिमाचल व शिवालिक)। भारत की सर्वोच्च चोटी: कंचनजंगा (8,598 m)।' },
  { id: 'thar', x: '29%', y: '34%', en: 'The Indian (Thar) Desert', hi: 'थार मरुस्थल', infoEn: 'Arid sandy plain in western Rajasthan receiving <150 mm annual rainfall. Luni is the only large seasonal river; crescent dunes are called Barchans.', infoHi: 'पश्चिमी राजस्थान का शुष्क मरुस्थल (<150 mm वार्षिक वर्षा)। लूनी यहाँ की एकमात्र बड़ी नदी है।' },
  { id: 'plains', x: '52%', y: '34%', en: 'The Northern Plains', hi: 'उत्तरी विशाल मैदान', infoEn: 'Fertile alluvial basin formed by Indus, Ganga, and Brahmaputra rivers (7 lakh sq. km); India’s agricultural heartland.', infoHi: 'सिंधु, गंगा व ब्रह्मपुत्र नदियों के जलोढ़ निक्षेप से निर्मित 7 लाख वर्ग किमी का अत्यंत उपजाऊ क्षेत्र।' },
  { id: 'deccan', x: '43%', y: '58%', en: 'The Deccan Plateau', hi: 'दक्कन का पठार', infoEn: 'Ancient triangular volcanic landmass south of river Narmada rich in black cotton soil (Deccan Trap) and mineral wealth.', infoHi: 'नर्मदा नदी के दक्षिण में स्थित प्राचीन त्रिभुजाकार पठार, काली मिट्टी (दक्कन ट्रैप) व खनिजों से समृद्ध।' },
  { id: 'wghats', x: '34%', y: '68%', en: 'Western Ghats (Sahyadri)', hi: 'पश्चिमी घाट (सह्याद्रि)', infoEn: 'Continuous escarpment (900–1600 m) causing heavy monsoon rain; highest peak Anai Mudi (2,695 m).', infoHi: 'सतत पर्वत श्रेणी (900–1600 m) जो भारी मानसूनी वर्षा कराती है; सर्वोच्च शिखर अनाईमुडी (2,695 m)।' },
  { id: 'andaman', x: '77%', y: '78%', en: 'Andaman & Nicobar Islands', hi: 'अंडमान एवं निकोबार द्वीप समूह', infoEn: 'Elevated submarine mountain arc in Bay of Bengal; Barren Island hosts India’s only active volcano.', infoHi: 'बंगाल की खाड़ी में स्थित द्वीप समूह; बैरेन द्वीप पर भारत का एकमात्र सक्रिय ज्वालामुखी स्थित है।' },
];

const IndiaReliefMapVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [selectedPin, setSelectedPin] = useState('himalayas');
  const current = INDIA_PINS.find((p) => p.id === selectedPin) || INDIA_PINS[0];

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'भारत का भौतिक मानचित्र — इंटरैक्टिव मानचित्र अभ्यास' : 'Interactive Physical Relief Map of India (Board Map Work)'}
        </h4>
        <span className="text-xs text-slate-500">
          {lang === 'hi' ? 'मानचित्र पिन चुनें' : 'Select any map marker to study'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 relative bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={INDIA_MAP_IMAGE_PATH}
            alt="Physical Relief Map of India"
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />
          {INDIA_PINS.map((pin, idx) => (
            <button
              key={pin.id}
              type="button"
              onClick={() => setSelectedPin(pin.id)}
              style={{ left: pin.x, top: pin.y }}
              aria-label={lang === 'hi' ? pin.hi : pin.en}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center border-2 border-white shadow-md transition-transform ${
                selectedPin === pin.id
                  ? 'bg-orange-600 text-white scale-115 ring-4 ring-orange-200'
                  : 'bg-blue-700 text-white hover:bg-orange-600'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-orange-700">
              {lang === 'hi' ? 'भौतिक विभाग विवरण' : 'Physiographic Division'}
            </p>
            <h5 className="font-display text-base font-bold text-slate-900 mt-1">
              {lang === 'hi' ? current.hi : current.en}
            </h5>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {lang === 'hi' ? current.infoHi : current.infoEn}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {INDIA_PINS.map((pin, idx) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedPin(pin.id)}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  selectedPin === pin.id
                    ? 'bg-orange-50 border-orange-300 text-orange-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span className="font-mono font-bold mr-2">{idx + 1}.</span>
                {lang === 'hi' ? pin.hi : pin.en}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   7. INTERACTIVE CIRCLE THEOREM 9.7 EXPLORER (Maths Ch 9)
   ========================================================= */
const CircleTheoremVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [centralAngle, setCentralAngle] = useState(110);
  const inscribedAngle = centralAngle / 2;
  const cx = 140;
  const cy = 125;
  const rad = 88;
  const halfRad = ((centralAngle / 2) * Math.PI) / 180;
  const px = cx - rad * Math.sin(halfRad);
  const py = cy + rad * Math.cos(halfRad);
  const qx = cx + rad * Math.sin(halfRad);
  const qy = cy + rad * Math.cos(halfRad);
  const ax = cx;
  const ay = cy - rad;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-6 flex justify-center">
        <svg viewBox="0 0 280 250" className="w-full max-w-[280px] bg-white border border-slate-200 rounded-xl" role="img" aria-label="Circle Theorem 9.7 diagram">
          <circle cx={cx} cy={cy} r={rad} fill="none" stroke="#334155" strokeWidth="2" />
          {/* Inscribed lines */}
          <line x1={ax} y1={ay} x2={px} y2={py} stroke="#7C3AED" strokeWidth="2" />
          <line x1={ax} y1={ay} x2={qx} y2={qy} stroke="#7C3AED" strokeWidth="2" />
          {/* Central lines */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#2563EB" strokeWidth="2.5" />
          <line x1={cx} y1={cy} x2={qx} y2={qy} stroke="#2563EB" strokeWidth="2.5" />
          {/* Chord PQ */}
          <line x1={px} y1={py} x2={qx} y2={qy} stroke="#EA580C" strokeWidth="2" strokeDasharray="5 3" />
          {/* Vertices */}
          <circle cx={cx} cy={cy} r="4.5" fill="#2563EB" />
          <circle cx={ax} cy={ay} r="4.5" fill="#7C3AED" />
          <circle cx={px} cy={py} r="4.5" fill="#EA580C" />
          <circle cx={qx} cy={qy} r="4.5" fill="#EA580C" />
          {/* Labels */}
          <text x={cx + 8} y={cy - 4} fontSize="11" fontWeight="700" fill="#1D4ED8">O ({centralAngle}°)</text>
          <text x={ax} y={ay - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#6D28D9">A ({inscribedAngle}°)</text>
          <text x={px - 14} y={py + 12} fontSize="11" fontWeight="700" fill="#C2410C">P</text>
          <text x={qx + 8} y={qy + 12} fontSize="11" fontWeight="700" fill="#C2410C">Q</text>
        </svg>
      </div>

      <div className="lg:col-span-6 space-y-4">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'प्रमेय 9.7: केंद्र कोण = 2 × परिधि कोण' : 'Theorem 9.7 Interactive Proof: ∠POQ = 2 × ∠PAQ'}
        </h4>
        <label className="block">
          <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
            <span>{lang === 'hi' ? 'केंद्रीय कोण ∠POQ बदलें' : 'Adjust Central Angle ∠POQ'}</span>
            <span className="font-mono font-bold text-blue-700 tabular-nums">{centralAngle}°</span>
          </div>
          <input type="range" min={40} max={180} step={2} value={centralAngle} onChange={(e) => setCentralAngle(Number(e.target.value))} className="w-full accent-blue-600" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'केंद्रीय कोण ∠POQ' : 'Central Angle ∠POQ'}</p>
            <p className="font-mono text-xl font-bold text-blue-700 tabular-nums">{centralAngle}°</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-xs text-slate-500">{lang === 'hi' ? 'परिधि कोण ∠PAQ' : 'Inscribed Angle ∠PAQ'}</p>
            <p className="font-mono text-xl font-bold text-purple-700 tabular-nums">{inscribedAngle}°</p>
          </div>
        </div>
        {centralAngle === 180 && (
          <p className="text-xs font-semibold text-emerald-700">
            {lang === 'hi'
              ? 'विशेष परिणाम: जब ∠POQ = 180° (व्यास), तब अर्धवृत्त में बना कोण ∠PAQ = 90° (समकोण) होता है!'
              : 'Special Corollary: When ∠POQ = 180° (diameter), the angle in a semicircle ∠PAQ = 90° (right angle)!'}
          </p>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   8. INTERACTIVE NUMBER LINE (Maths Ch 1)
   ========================================================= */
const NumberLineVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [nVal, setNVal] = useState<2 | 3 | 5>(2);
  const rootVal = Math.sqrt(nVal);
  const unitPx = 70;
  const originX = 45;
  const baseY = 130;
  const baseLen = nVal === 5 ? 2 : 1;
  const heightLen = nVal === 3 ? Math.sqrt(2) : 1;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'संख्या रेखा पर अपरिमेय संख्या (√2, √3, √5) का निर्माण' : 'Locating Irrational Numbers (√2, √3, √5) on the Number Line'}
        </h4>
        <div className="flex gap-2">
          {([2, 3, 5] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNVal(n)}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border ${
                nVal === n ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              √{n}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 380 175" className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl" role="img" aria-label={`Locating square root of ${nVal}`}>
        <line x1="20" y1={baseY} x2="355" y2={baseY} stroke="#334155" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((tick) => (
          <g key={tick}>
            <line x1={originX + tick * unitPx} y1={baseY - 5} x2={originX + tick * unitPx} y2={baseY + 5} stroke="#334155" strokeWidth="1.5" />
            <text x={originX + tick * unitPx} y={baseY + 20} textAnchor="middle" fontSize="11" fill="#475569" fontWeight="600">
              {tick}
            </text>
          </g>
        ))}
        {/* Right triangle */}
        <polygon
          points={`${originX},${baseY} ${originX + baseLen * unitPx},${baseY} ${originX + baseLen * unitPx},${baseY - heightLen * unitPx}`}
          fill="rgba(37, 99, 235, 0.12)"
          stroke="#2563EB"
          strokeWidth="2"
        />
        {/* Compass Arc */}
        <path
          d={`M ${originX + baseLen * unitPx} ${baseY - heightLen * unitPx} A ${rootVal * unitPx} ${rootVal * unitPx} 0 0 1 ${originX + rootVal * unitPx} ${baseY}`}
          fill="none"
          stroke="#EA580C"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
        <circle cx={originX + rootVal * unitPx} cy={baseY} r="5" fill="#EA580C" />
        <text x={originX + rootVal * unitPx} y={baseY - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill="#C2410C">
          √{nVal} ≈ {rootVal.toFixed(3)}
        </text>
        <text x={originX + (baseLen * unitPx) / 2} y={baseY - heightLen * unitPx / 2 - 8} fontSize="11" fontWeight="700" fill="#1D4ED8">
          h = √{nVal}
        </text>
      </svg>

      <p className="text-sm text-slate-600 font-mono">
        {nVal === 2 && 'Pythagoras: √(1² + 1²) = √2 ≈ 1.414'}
        {nVal === 3 && 'Pythagoras: √((√2)² + 1²) = √3 ≈ 1.732'}
        {nVal === 5 && 'Pythagoras: √(2² + 1²) = √5 ≈ 2.236'}
      </p>
    </div>
  );
};

/* =========================================================
   9. INTERACTIVE COMPUTER ARCHITECTURE & OTHER VISUALS
   ========================================================= */
const ComputerArchitectureVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [part, setPart] = useState<'input' | 'cu' | 'alu' | 'mem' | 'output'>('alu');
  const details = {
    input: { en: 'Input Unit (Keyboard, Mouse, Scanner): Converts user commands into binary (0s and 1s) for CPU processing.', hi: 'इनपुट इकाई (कीबोर्ड, माउस, स्कैनर): उपयोगकर्ता डेटा को बाइनरी (0 व 1) में बदलकर CPU को भेजती है।' },
    cu: { en: 'Control Unit (CU): Acts as the traffic controller, fetching instructions from memory and coordinating ALU & I/O devices.', hi: 'कंट्रोल यूनिट (CU): मेमोरी से निर्देश लाती है और कंप्यूटर के सभी भागों में समन्वय बनाती है।' },
    alu: { en: 'Arithmetic Logic Unit (ALU): Executes all mathematical (+, −, ×, ÷) and logical (<, >, =) operations.', hi: 'ALU: सभी अंकगणितीय (+, −, ×, ÷) और तार्किक तुलना (<, >, =) संक्रियाएँ करती है।' },
    mem: { en: 'Memory Unit (RAM/ROM/SSD): Primary RAM stores active programs; Secondary SSD/HDD keeps files permanently.', hi: 'मेमोरी इकाई: प्राथमिक RAM चालू प्रोग्राम रखती है और द्वितीयक SSD/HDD फाइलें स्थायी रखती है।' },
    output: { en: 'Output Unit (Monitor, Printer, Speakers): Converts processed binary results back into human-readable form.', hi: 'आउटपुट इकाई (मॉनिटर, प्रिंटर): संसाधित परिणामों को उपयोगकर्ता के समझने योग्य रूप में प्रस्तुत करती है।' },
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <h4 className="font-display text-lg font-bold text-slate-900">
        {lang === 'hi' ? 'कंप्यूटर संरचना ब्लॉक आरेख (भाग पर क्लिक करें)' : 'Interactive Computer Architecture Block Diagram (Click Any Unit)'}
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <button
          type="button"
          onClick={() => setPart('input')}
          className={`p-4 rounded-xl border text-center font-semibold text-sm transition-colors ${
            part === 'input' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
          }`}
        >
          {lang === 'hi' ? 'इनपुट इकाई (Input)' : 'Input Unit'}
        </button>

        <div className="bg-white border-2 border-purple-300 rounded-xl p-4 space-y-2">
          <p className="text-xs font-bold text-purple-700 text-center">CPU (Central Processing Unit)</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPart('cu')}
              className={`p-2.5 rounded-lg text-xs font-semibold border ${
                part === 'cu' ? 'bg-purple-600 text-white border-purple-600' : 'bg-purple-50 text-purple-900 border-purple-200'
              }`}
            >
              Control Unit
            </button>
            <button
              type="button"
              onClick={() => setPart('alu')}
              className={`p-2.5 rounded-lg text-xs font-semibold border ${
                part === 'alu' ? 'bg-orange-600 text-white border-orange-600' : 'bg-orange-50 text-orange-900 border-orange-200'
              }`}
            >
              ALU
            </button>
          </div>
          <button
            type="button"
            onClick={() => setPart('mem')}
            className={`w-full p-2.5 rounded-lg text-xs font-semibold border ${
              part === 'mem' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}
          >
            {lang === 'hi' ? 'मेमोरी इकाई (RAM / ROM / Storage)' : 'Memory Unit (RAM / ROM / Storage)'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPart('output')}
          className={`p-4 rounded-xl border text-center font-semibold text-sm transition-colors ${
            part === 'output' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
          }`}
        >
          {lang === 'hi' ? 'आउटपुट इकाई (Output)' : 'Output Unit'}
        </button>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg p-4 text-sm text-slate-700">
        {details[part][lang]}
      </div>
    </div>
  );
};

const HumanTissuesVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [tab, setTab] = useState<'epi' | 'mus' | 'ner' | 'con'>('epi');
  const info = {
    epi: { en: 'Epithelial Tissue: Protective outer & inner lining of skin, mouth, blood vessels, lung alveoli, and kidney tubules.', hi: 'एपिथीलियमी ऊतक: त्वचा, मुँह, रक्त वाहिनियों और फेफड़ों की कूपिकाओं का सुरक्षात्मक आवरण।' },
    mus: { en: 'Muscular Tissue: Elongated contractile proteins enabling body movement (Striated/Voluntary, Smooth/Involuntary, Cardiac/Heart).', hi: 'पेशीय ऊतक: संकुचनशील प्रोटीन द्वारा शरीर में गति उत्पन्न करते हैं (रेखित, चिकनी व कार्डियक पेशी)।' },
    ner: { en: 'Nervous Tissue: Brain, spinal cord, and nerves made of neurons transmitting rapid electrical impulses up to 1 m long.', hi: 'तंत्रिका ऊतक: मस्तिष्क, मेरुरज्जु व न्यूरॉन जो तीव्र विद्युतीय संवेदनाओं का संचरण करते हैं।' },
    con: { en: 'Connective Tissue: Blood (plasma + RBC/WBC/platelets), Bone, Cartilage, Ligament, Tendon, and Adipose fat storage.', hi: 'संयोजी ऊतक: रक्त, अस्थि, उपास्थि, स्नायु (Ligament), कंडरा (Tendon) और वसामय ऊतक।' },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <img
          src={TISSUES_IMAGE_PATH}
          alt="Four Animal Tissue Cross-Sections: Epithelial, Muscular, Nervous, Blood Connective"
          referrerPolicy="no-referrer"
          className="w-full h-auto block"
        />
      </div>
      <div className="lg:col-span-5 space-y-3">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'मानव एवं जंतु ऊतक — सूक्ष्मदर्शी संरचना' : 'Animal & Human Tissues — Microscopic Study'}
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'epi', en: 'Epithelial', hi: 'एपिथीलियमी' },
              { id: 'mus', en: 'Muscular', hi: 'पेशीय' },
              { id: 'ner', en: 'Nervous', hi: 'तंत्रिका' },
              { id: 'con', en: 'Blood / Connective', hi: 'रक्त / संयोजी' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border ${
                tab === item.id ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {lang === 'hi' ? item.hi : item.en}
            </button>
          ))}
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4 text-sm text-slate-700 leading-relaxed">
          {info[tab][lang]}
        </div>
      </div>
    </div>
  );
};

const TriangleCongruenceVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [rule, setRule] = useState<'SAS' | 'ASA' | 'SSS' | 'RHS'>('SAS');
  const desc = {
    SAS: { en: 'Side–Angle–Side: Two sides and the INCLUDED angle between them are equal.', hi: 'SAS (भुजा–कोण–भुजा): दो भुजाएँ और उनके बीच का अंतर्गत कोण बराबर हों।' },
    ASA: { en: 'Angle–Side–Angle: Two angles and the INCLUDED side between them are equal.', hi: 'ASA (कोण–भुजा–कोण): दो कोण और उनके बीच की भुजा बराबर हो।' },
    SSS: { en: 'Side–Side–Side: All three corresponding sides of both triangles are equal.', hi: 'SSS (भुजा–भुजा–भुजा): तीनों संगत भुजाएँ बराबर हों।' },
    RHS: { en: 'Right Angle–Hypotenuse–Side: In right triangles, 90° angle, hypotenuse & one side are equal.', hi: 'RHS: समकोण त्रिभुजों में समकोण (90°), कर्ण और एक अन्य भुजा बराबर हो।' },
  };
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-lg font-bold text-slate-900">
          {lang === 'hi' ? 'त्रिभुज सर्वांगसमता कसौटी विज़ुअलाइज़र' : 'Triangle Congruence Criteria Explorer'}
        </h4>
        <div className="flex gap-2">
          {(['SAS', 'ASA', 'SSS', 'RHS'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRule(r)}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border ${
                rule === r ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 420 150" className="w-full max-w-xl bg-white border border-slate-200 rounded-xl" role="img" aria-label={`Triangle Congruence ${rule}`}>
        {/* Triangle ABC */}
        <polygon points="35,125 165,125 90,25" fill="rgba(37,99,235,0.08)" stroke="#2563EB" strokeWidth="2.5" />
        <text x="26" y="135" fontSize="11" fontWeight="700" fill="#1E3A8A">B</text>
        <text x="168" y="135" fontSize="11" fontWeight="700" fill="#1E3A8A">C</text>
        <text x="86" y="18" fontSize="11" fontWeight="700" fill="#1E3A8A">A</text>
        {/* Congruence Symbol */}
        <text x="210" y="85" textAnchor="middle" fontSize="22" fontWeight="700" fill="#059669">≅</text>
        {/* Triangle PQR */}
        <polygon points="255,125 385,125 310,25" fill="rgba(5,150,105,0.08)" stroke="#059669" strokeWidth="2.5" />
        <text x="246" y="135" fontSize="11" fontWeight="700" fill="#065F46">Q</text>
        <text x="388" y="135" fontSize="11" fontWeight="700" fill="#065F46">R</text>
        <text x="306" y="18" fontSize="11" fontWeight="700" fill="#065F46">P</text>
        {/* Highlight badge inside SVG */}
        <text x="210" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EA580C">
          △ABC ≅ △PQR ({rule})
        </text>
      </svg>
      <p className="text-sm text-slate-700">{desc[rule][lang]}</p>
    </div>
  );
};

const PalampurFlowVisualizer: React.FC<{ lang: Language }> = ({ lang }) => {
  const steps = [
    { num: '01', en: 'Land (Fixed Resource)', hi: 'भूमि (स्थिर संसाधन)', color: 'border-emerald-300 bg-emerald-50 text-emerald-900', subEn: '2.25 ha average; multiple cropping & HYV irrigation', subHi: 'बहुविध फसल प्रणाली व नलकूप सिंचाई' },
    { num: '02', en: 'Labour (Workforce)', hi: 'श्रम (मानव श्रम)', color: 'border-blue-300 bg-blue-50 text-blue-900', subEn: 'Small farmers & landless wage workers', subHi: 'छोटे किसान एवं भूमिहीन श्रमिक' },
    { num: '03', en: 'Physical Capital', hi: 'भौतिक पूँजी', color: 'border-orange-300 bg-orange-50 text-orange-900', subEn: 'Fixed (Tractors/Tools) + Working (Seeds/Cash)', subHi: 'स्थायी (ट्रैक्टर) + कार्यशील (बीज/नकद)' },
    { num: '04', en: 'Human Capital', hi: 'मानव पूँजी', color: 'border-purple-300 bg-purple-50 text-purple-900', subEn: 'Knowledge & enterprise combining all inputs', subHi: 'ज्ञान व उद्यम जो सभी कारकों को जोड़ता है' },
  ];
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <h4 className="font-display text-lg font-bold text-slate-900">
        {lang === 'hi' ? 'अर्थशास्त्र प्रवाह आरेख: उत्पादन के चार कारक (पालमपुर गाँव)' : 'Economics Flowchart: Four Factors of Production (Village Palampur)'}
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {steps.map((s) => (
          <div key={s.num} className={`rounded-xl border p-4 ${s.color}`}>
            <p className="font-mono text-xs font-bold opacity-75">{s.num}</p>
            <h5 className="font-display font-bold text-sm mt-1">{lang === 'hi' ? s.hi : s.en}</h5>
            <p className="text-xs mt-1.5 opacity-90">{lang === 'hi' ? s.subHi : s.subEn}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const FrenchRevPyramid: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
      <h4 className="font-display text-lg font-bold text-slate-900">
        {lang === 'hi' ? '18वीं सदी के फ्रांसीसी समाज की तीन एस्टेट संरचना' : 'Structure of 18th-Century French Society (The Three Estates)'}
      </h4>
      <div className="space-y-2.5 max-w-2xl">
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3.5 flex justify-between items-center gap-4">
          <div>
            <p className="font-display font-bold text-sm text-purple-900">{lang === 'hi' ? 'प्रथम एस्टेट — पादरी वर्ग (~0.5%)' : '1st Estate — Clergy (~0.5% of population)'}</p>
            <p className="text-xs text-purple-800">{lang === 'hi' ? 'करों से पूर्ण छूट · चर्च कर (टाइड) वसूलते थे' : 'Exempt from state taxes · Collected Tithe (1/10th produce)'}</p>
          </div>
          <span className="font-mono text-xs font-bold text-purple-700 shrink-0">0% Tax</span>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3.5 flex justify-between items-center gap-4">
          <div>
            <p className="font-display font-bold text-sm text-blue-900">{lang === 'hi' ? 'द्वितीय एस्टेट — कुलीन वर्ग (~1.5%)' : '2nd Estate — Nobility (~1.5% of population)'}</p>
            <p className="text-xs text-blue-800">{lang === 'hi' ? 'जन्मसिद्ध सामंती विशेषाधिकार · कर मुक्त' : 'Feudal privileges by birth · Exempt from Taille'}</p>
          </div>
          <span className="font-mono text-xs font-bold text-blue-700 shrink-0">0% Tax</span>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3.5 flex justify-between items-center gap-4">
          <div>
            <p className="font-display font-bold text-sm text-orange-900">{lang === 'hi' ? 'तृतीय एस्टेट — किसान, कारीगर, व्यापारी, वकील (~98%)' : '3rd Estate — Peasants, Artisans, Merchants, Lawyers (~98%)'}</p>
            <p className="text-xs text-orange-800">{lang === 'hi' ? 'संपूर्ण कर बोझ: टाइल (प्रत्यक्ष कर) + टाइद + अप्रत्यक्ष कर' : 'Paid ALL taxes: Taille (direct), Tithe (Church), and indirect taxes on salt/tobacco'}</p>
          </div>
          <span className="font-mono text-xs font-bold text-orange-700 shrink-0">100% Burden</span>
        </div>
      </div>
    </div>
  );
};

export const ChapterVisualAid: React.FC<{ visualAidId?: VisualAidId; lang: Language }> = ({
  visualAidId,
  lang,
}) => {
  if (!visualAidId) return null;
  switch (visualAidId) {
    case 'science-atom-bohr':
      return <BohrAtomVisualizer lang={lang} />;
    case 'science-motion-graph':
      return <MotionGraphVisualizer lang={lang} />;
    case 'math-geometry-solids':
      return <GeometrySolidsVisualizer lang={lang} />;
    case 'science-cell-compare':
      return <CellInteractiveDiagram lang={lang} />;
    case 'science-human-tissues':
      return <HumanTissuesVisualizer lang={lang} />;
    case 'sst-india-relief':
      return <IndiaReliefMapVisualizer lang={lang} />;
    case 'math-circle-theorems':
      return <CircleTheoremVisualizer lang={lang} />;
    case 'math-number-line':
      return <NumberLineVisualizer lang={lang} />;
    case 'math-triangle-congruence':
      return <TriangleCongruenceVisualizer lang={lang} />;
    case 'sst-palampur-flow':
      return <PalampurFlowVisualizer lang={lang} />;
    case 'sst-french-revolution':
      return <FrenchRevPyramid lang={lang} />;
    case 'it-computer-architecture':
      return <ComputerArchitectureVisualizer lang={lang} />;
    default:
      return null;
  }
};
