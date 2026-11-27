/*
 * build_brief.js — reusable generator for research briefs.
 *
 * This encodes the exact docx-js helper pattern, styles, citation superscripts,
 * and quote blocks used across the research briefs this skill produces.
 *
 * HOW TO USE:
 *   1. Keep all the helper functions and the document/styles block unchanged.
 *   2. Replace the CONTENT section (between the marked banners) with the brief's
 *      actual sections, using the helpers below.
 *   3. Run with the docx module on NODE_PATH, e.g.:
 *        export NODE_PATH=/home/claude/.npm-global/lib/node_modules
 *        node build_brief.js
 *   4. Validate + render-check + present (see SKILL.md Step 4).
 *
 * HELPERS (the vocabulary for building content):
 *   H1(text)                      - section heading (navy)
 *   H2(text)                      - subsection heading (blue)
 *   MP([runs], opts)              - mixed-run paragraph; runs are Run/Bold/Italic/Cite
 *   Bullet([runs])                - bulleted item (runs or a single string)
 *   Run(text, {bold,italics,...}) - a text run
 *   Bold(text) / Italic(text)     - shorthand runs
 *   Cite(n)                       - superscript citation marker  [n]
 *   QuoteCited(text, attribution, n) - indented italic attributed quote with citation
 *   Source(n, text)               - a numbered sources-page entry (hanging indent)
 *   PageBreakP()                  - a hard page break (use only at major pivots)
 *
 * CITATION RULE: every researched claim ends with Cite(n); every Cite(n) must have a
 *   matching Source(n, ...). QUOTE RULE: quotes < 15 words, one per source, attributed.
 */

const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
        LevelFormat, PageBreak } = require('docx');
const fs = require('fs');

// ---------------- Helpers (do not change) ----------------
const Bold   = (text) => new TextRun({ text, bold: true });
const Italic = (text) => new TextRun({ text, italics: true });
const Run    = (text, opts = {}) => new TextRun({ text, ...opts });
const Cite   = (n) => new TextRun({ text: ` [${n}]`, superScript: true });

const MP = (runs, opts = {}) => new Paragraph({
  children: runs,
  spacing: { after: 120, ...opts.spacing },
  ...opts.para
});

const Bullet = (runs) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  children: Array.isArray(runs) ? runs : [new TextRun(runs)],
  spacing: { after: 80 }
});

const H1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  children: [new TextRun(text)],
  spacing: { before: 240, after: 180 }
});
const H2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  children: [new TextRun(text)],
  spacing: { before: 220, after: 140 }
});

const QuoteCited = (text, attribution, citeNum) => new Paragraph({
  children: [
    new TextRun({ text: `\u201C${text}\u201D `, italics: true }),
    new TextRun({ text: `\u2014 ${attribution}`, italics: true, color: "555555" }),
    new TextRun({ text: ` [${citeNum}]`, superScript: true })
  ],
  indent: { left: 720, right: 720 },
  spacing: { before: 120, after: 160 }
});

const PageBreakP = () => new Paragraph({ children: [new PageBreak()] });

const Source = (n, text) => new Paragraph({
  children: [
    new TextRun({ text: `[${n}] `, bold: true }),
    new TextRun({ text, size: 20 })
  ],
  spacing: { after: 80 },
  indent: { left: 360, hanging: 360 }
});

// Convenience for the title block + executive summary heading
const TitleLine = (text) => new Paragraph({
  children: [new TextRun({ text, bold: true, size: 36 })],
  alignment: AlignmentType.CENTER, spacing: { before: 240, after: 120 }
});
const SubtitleLine = (text) => new Paragraph({
  children: [new TextRun({ text, italics: true, size: 22, color: "555555" })],
  alignment: AlignmentType.CENTER, spacing: { after: 320 }
});
const ExecHeading = () => new Paragraph({
  children: [new TextRun({ text: "Executive Summary", bold: true, size: 26, color: "1F3864" })],
  spacing: { before: 80, after: 140 },
  border: { bottom: { color: "1F3864", space: 4, style: "single", size: 8 } }
});
const MiniHeading = (text) => new Paragraph({
  children: [new TextRun({ text, bold: true, size: 22, color: "1F3864" })],
  spacing: { before: 200, after: 100 }
});
const ReadLine = (text) => new Paragraph({
  children: [new TextRun({ text: `\u00B7 ${text}`, size: 21 })],
  spacing: { after: 60 }
});

// =======================================================
// ============== CONTENT  (replace below) ===============
// =======================================================
// This is a minimal skeleton showing the standard spine. Replace the example
// text with the brief's real, researched, cited content. Keep the ordering.

const children = [];

// ---- Title page ----
children.push(TitleLine("Brief Title Goes Here"));
children.push(SubtitleLine("How Company A, Company B\u2026 do <practice> \u2014 and what we can learn"));
children.push(ExecHeading());
children.push(MP([
  Run("Open with the gap/problem in one or two sentences, then the synthesised answer "),
  Run("(\u201C[N] patterns appear everywhere: \u2026\u201D), then the realistic expectation. Every "),
  Run("researched claim carries a citation."), Cite(1)
]));
children.push(MiniHeading("How to read this"));
children.push(ReadLine("The [N] patterns that show up everywhere"));
children.push(ReadLine("Deep dives: Company A and Company B"));
children.push(ReadLine("Quick profiles: the rest"));
children.push(ReadLine("What\u2019s worth stealing \u2014 opinionated, applied"));
children.push(ReadLine("Sources"));
children.push(PageBreakP());

// ---- Framework section ----
children.push(H1("The [N] patterns that show up everywhere"));
children.push(MP([Run("State the cross-company synthesis up front so the reader has the lens.")]));
children.push(H2("1. First pattern"));
children.push(MP([Run("Explain the pattern in prose. Cite the evidence."), Cite(1)]));
children.push(QuoteCited("A short, vivid line under fifteen words", "Name, Role, Company", 2));

// ---- Deep dives ----
children.push(PageBreakP());
children.push(H1("Deep dive: Company A"));
children.push(H2("What they do"));
children.push(MP([Run("Describe the practice, then explain the mechanism \u2014 why it works."), Cite(3)]));

// ---- Quick profiles ----
children.push(H1("Quick profiles"));
children.push(H2("Company C"));
children.push(Bullet([Bold("Practice."), Run(" One concrete practice, cited."), Cite(4)]));

// ---- What to steal ----
children.push(PageBreakP());
children.push(H1("What\u2019s worth stealing"));
children.push(MP([Run("Opinionated. Moves ordered by leverage, applied to the user\u2019s context.")]));
children.push(H2("Priority 1: \u2026"));
children.push(MP([Run("The move, why it\u2019s highest-leverage, and how to start."), Cite(1)]));
children.push(H2("What I\u2019d hold off on"));
children.push(Bullet([Bold("Don\u2019t do X."), Run(" Because \u2026")]));

// ---- Sources ----
children.push(PageBreakP());
children.push(H1("Sources"));
children.push(MP([Run("All references retrieved [month year]. Inline citations [n] correspond to the entries below.",
  { italics: true, color: "555555", size: 20 })]));
children.push(Source(1, "Author/Org. \u201CTitle.\u201D Publication. https://example.com"));
children.push(Source(2, "Author/Org. \u201CTitle.\u201D Publication. https://example.com"));
children.push(Source(3, "Author/Org. \u201CTitle.\u201D Publication. https://example.com"));
children.push(Source(4, "Author/Org. \u201CTitle.\u201D Publication. https://example.com"));

// =======================================================
// ============ END CONTENT  (do not change below) =======
// =======================================================

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Calibri", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Calibri", color: "1F3864" },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Calibri", color: "2E5395" },
        paragraph: { spacing: { before: 220, after: 120 }, outlineLevel: 1 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 },
              margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
    },
    children
  }]
});

const OUT = process.argv[2] || "/home/claude/research-brief.docx";
Packer.toBuffer(doc).then(buffer => { fs.writeFileSync(OUT, buffer); console.log("OK ->", OUT); });
