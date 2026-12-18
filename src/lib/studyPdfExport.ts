import { Chapter, Language, SchoolProfile, Subject } from '../types/curriculum';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a clean, self-contained printable/offline HTML study booklet for any Class 9 chapter.
 * Opens directly in any browser on mobile or desktop and prints cleanly to PDF.
 */
export function downloadChapterStudyBooklet(params: {
  chapter: Chapter;
  subject: Subject;
  lang: Language;
  boardLabel: string;
  school: SchoolProfile | null;
}): void {
  const { chapter, subject, lang, boardLabel, school } = params;
  const t = (b: { en: string; hi: string }) => escapeHtml(b[lang]);

  const notesHtml = chapter.notes
    .map(
      (sec, idx) => `
      <div class="block">
        <h3>${idx + 1}. ${t(sec.heading)}</h3>
        <ul>
          ${sec.points.map((pt) => `<li>${t(pt)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const defsHtml =
    chapter.definitions.length > 0
      ? `<section>
          <h2>${lang === 'hi' ? 'महत्वपूर्ण परिभाषाएँ' : 'Important Definitions'}</h2>
          ${chapter.definitions
            .map((d) => `<p><strong>${t(d.term)}:</strong> ${t(d.meaning)}</p>`)
            .join('')}
        </section>`
      : '';

  const formulasHtml =
    chapter.formulas && chapter.formulas.length > 0
      ? `<section>
          <h2>${lang === 'hi' ? 'महत्वपूर्ण सूत्र एवं नियम' : 'Important Formulas & Rules'}</h2>
          ${chapter.formulas
            .map(
              (f) =>
                `<div class="formula"><strong>${t(f.label)}</strong>: <code>${escapeHtml(f.expression)}</code><br/><span>${t(f.explanation)}</span></div>`
            )
            .join('')}
        </section>`
      : '';

  const solutionsHtml =
    chapter.workedSolutions.length > 0
      ? `<section>
          <h2>${lang === 'hi' ? 'चरण-दर-चरण हल (Worked Solutions)' : 'Step-by-Step Worked Solutions'}</h2>
          ${chapter.workedSolutions
            .map(
              (s, i) => `
              <div class="block">
                <p><strong>Q${i + 1} (${escapeHtml(s.exerciseRef)}):</strong> ${t(s.question)}</p>
                <ol>${s.steps.map((st) => `<li>${t(st)}</li>`).join('')}</ol>
                <p class="ans"><strong>${lang === 'hi' ? 'उत्तर:' : 'Final Answer:'}</strong> ${t(s.finalAnswer)}</p>
              </div>`
            )
            .join('')}
        </section>`
      : '';

  const qaGroups = [
    { title: lang === 'hi' ? 'अति लघु उत्तरीय प्रश्न (VSA)' : 'Very Short Answer Questions (VSA)', items: chapter.vsaQuestions },
    { title: lang === 'hi' ? 'लघु उत्तरीय प्रश्न (SA)' : 'Short Answer Questions (SA)', items: chapter.saQuestions },
    { title: lang === 'hi' ? 'दीर्घ उत्तरीय प्रश्न (LA)' : 'Long Answer Questions (LA)', items: chapter.laQuestions },
  ]
    .filter((g) => g.items.length > 0)
    .map(
      (g) => `<section>
        <h2>${g.title}</h2>
        ${g.items
          .map(
            (q, i) =>
              `<div class="block"><p><strong>Q${i + 1}.</strong> ${t(q.q)}</p><p>${t(q.a)}</p></div>`
          )
          .join('')}
      </section>`
    )
    .join('');

  const mcqHtml =
    chapter.mcqs.length > 0
      ? `<section>
          <h2>${lang === 'hi' ? 'बहुविकल्पीय प्रश्न (MCQs) एवं उत्तर कुंजी' : 'Multiple Choice Questions (MCQs) & Answer Key'}</h2>
          ${chapter.mcqs
            .map(
              (m, i) => `
              <div class="block">
                <p><strong>${i + 1}.</strong> ${t(m.question)}</p>
                <p>${m.options
                  .map((o, idx) => `(${String.fromCharCode(65 + idx)}) ${t(o)}`)
                  .join(' &nbsp;&nbsp; ')}</p>
                <p class="ans"><strong>${lang === 'hi' ? 'सही उत्तर:' : 'Correct:'}</strong> (${String.fromCharCode(65 + m.correctIndex)}) ${t(m.explanation)}</p>
              </div>`
            )
            .join('')}
        </section>`
      : '';

  const schoolLine = school ? `${t(school.name)} (${t(school.city)}) · ` : '';

  const htmlDoc = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <title>${t(chapter.title)} - Class 9 Study Material</title>
  <style>
    body { font-family: system-ui, -apple-system, 'Noto Sans Devanagari', sans-serif; color: #0f172a; line-height: 1.65; max-width: 860px; margin: 0 auto; padding: 28px; }
    header { border-bottom: 2px solid #1d4ed8; padding-bottom: 14px; margin-bottom: 22px; }
    .kicker { font-size: 12px; color: #1d4ed8; font-weight: 700; margin: 0 0 6px; }
    h1 { font-size: 24px; margin: 0 0 6px; }
    .meta { font-size: 13px; color: #475569; margin: 0; }
    h2 { font-size: 18px; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 26px; }
    h3 { font-size: 15px; margin: 0 0 6px; color: #0f172a; }
    .block { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 16px; margin-bottom: 12px; }
    .formula { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 10px 14px; margin-bottom: 10px; }
    code { font-family: ui-monospace, monospace; font-weight: 700; color: #1e40af; }
    .ans { color: #065f46; }
    footer { margin-top: 32px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 12px; }
    @media print { body { padding: 12px; } .block { break-inside: avoid; } }
  </style>
</head>
<body>
  <header>
    <p class="kicker">Sharma Classes for Ninth Class · ${schoolLine}${escapeHtml(boardLabel)}</p>
    <h1>${lang === 'hi' ? `अध्याय ${chapter.chapterNumber}:` : `Chapter ${chapter.chapterNumber}:`} ${t(chapter.title)}</h1>
    <p class="meta">${t(subject.name)} · ${escapeHtml(chapter.exerciseNumbers.join(', '))}</p>
  </header>
  <section>
    <h2>${lang === 'hi' ? 'त्वरित सारांश (Short Revision Notes)' : 'Quick Overview & Short Revision Notes'}</h2>
    <div class="block">
      <p>${t(chapter.overview)}</p>
      <p><strong>${lang === 'hi' ? 'प्रमुख विषय:' : 'Key Topics:'}</strong> ${chapter.topics.map((tp) => t(tp)).join(' · ')}</p>
    </div>
  </section>
  <section>
    <h2>${lang === 'hi' ? 'विस्तृत अध्याय नोट्स (Detailed Long Notes)' : 'Detailed Chapter Notes (Long Notes)'}</h2>
    ${notesHtml}
  </section>
  ${defsHtml}
  ${formulasHtml}
  ${solutionsHtml}
  ${qaGroups}
  ${mcqHtml}
  <footer>
    Sharma Classes for Ninth Class — Original Class 9 Study Material (${escapeHtml(boardLabel)}). Open in any browser and press Ctrl+P / Save as PDF for offline printing.
  </footer>
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = chapter.id.replace(/[^a-z0-9-_]/gi, '_');
  a.href = url;
  a.download = `Class9_${safeName}_${lang}_Study_Notes.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
