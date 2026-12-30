// The document of one résumé PDF and the few ways of writing in it: tagged
// text, decoration and measured heights.
import { Buffer } from "node:buffer";
import PDFDocument from "pdfkit";
import { loadTypeScript } from "./load-typescript.mjs";

const { colors, print, typography } = loadTypeScript("src/styles/tokens.ts");

export const WEIGHT = typography.weight;

export const COLORS = {
  ink: colors.onPrimary,
  soft: print.soft,
  link: print.link,
  line: print.line,
  bar: colors.primary,
};

const FONT_FOLDER = "node_modules/@expo-google-fonts/schibsted-grotesk";
const FONT_NAMES = {
  [typography.weight.regular]: "400Regular",
  [typography.weight.medium]: "500Medium",
  [typography.weight.bold]: "700Bold",
  [typography.weight.heavy]: "800ExtraBold",
};

// In pt, on A4.
export const PAGE = { width: 595.28, height: 841.89, top: 44, bottom: 40 };
export const SIDE = 46;
export const WIDTH = PAGE.width - 2 * SIDE;

// Without ligatures: a reader of the file got "Certifcados" for "Certificados".
export const PLAIN = { features: { liga: false } };

function openDocument({ language, documentTitle }) {
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: PAGE.top, bottom: PAGE.bottom, left: SIDE, right: SIDE },
    pdfVersion: "1.7",
    tagged: true,
    lang: language,
    displayTitle: true,
    bufferPages: true,
    // Fixed dates: the same input gives the same file.
    info: {
      Title: documentTitle,
      Author: "Renan Girardi",
      CreationDate: new Date(0),
      ModDate: new Date(0),
    },
  });
  for (const [weight, name] of Object.entries(FONT_NAMES)) {
    const file = `${FONT_FOLDER}/${name}/SchibstedGrotesk_${name}.ttf`;
    doc.registerFont(`w${weight}`, file);
  }
  return doc;
}

/** The characters of the texts that some weight of the font cannot draw. */
export function listMissingGlyphs(content, texts) {
  const doc = openDocument(content);
  const characters = new Set(texts.join(""));
  const missing = new Set();
  for (const weight of Object.keys(FONT_NAMES)) {
    // pdfkit has no public way to ask a font for a glyph.
    const { font } = doc.font(`w${weight}`)._font;
    for (const character of characters) {
      if (!font.hasGlyphForCodePoint(character.codePointAt(0))) {
        missing.add(character);
      }
    }
  }
  return [...missing];
}

export function createPen(content) {
  const doc = openDocument(content);
  const chunks = [];
  const bytes = new Promise((resolve, reject) => {
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  const root = doc.struct("Document");
  doc.addStructure(root);
  return { doc, root, bytes, y: PAGE.top };
}

function options(style, width) {
  const { size, leading = 0.22 } = style;
  return { ...PLAIN, width, lineGap: size * leading };
}

function setFont(doc, { size, weight }) {
  doc.font(`w${weight}`).fontSize(size);
}

export function heightOf(pen, text, style, width) {
  setFont(pen.doc, style);
  return pen.doc.heightOfString(text, options(style, width));
}

export function widthOf(pen, text, style) {
  setFont(pen.doc, style);
  return pen.doc.widthOfString(text, PLAIN);
}

/** Writes a heading or paragraph at `x` and `y`, and gives its height. */
export function write(pen, tag, text, style, { x, y = pen.y, width, link }) {
  const { doc, root } = pen;
  setFont(doc, style);
  doc.fillColor(style.color);
  const all = options(style, width);
  if (link) Object.assign(all, { link, underline: false });
  const draw = () => doc.text(text, x, y, all);
  // The `Link` tag is what tells a screen reader that the text is a link.
  const inside = link ? doc.struct("Link", draw) : draw;
  root.add(doc.struct(tag, [inside]));
  return doc.heightOfString(text, all);
}

/** A paragraph that starts with a link in its own language. */
export function writeCertificate(pen, certificate, style, rest, { x, width }) {
  const { doc, root } = pen;
  const paragraph = doc.struct("P");
  root.add(paragraph);
  const name = () => {
    setFont(doc, style);
    doc.fillColor(style.color).text(certificate.name, x, pen.y, {
      ...options(style, width),
      continued: true,
      link: certificate.url,
    });
  };
  paragraph.add(doc.struct("Link", { lang: certificate.lang }, name));
  paragraph.add(() => {
    setFont(doc, rest);
    doc
      .fillColor(rest.color)
      .text(certificate.issued, { ...PLAIN, link: null });
  });
  paragraph.end();
}

/** What a screen reader skips: bar, lines, dots and page numbers. */
export function decorate(pen, draw, type = "Layout") {
  pen.doc.markContent("Artifact", { type });
  draw(pen.doc);
  pen.doc.endMarkedContent();
}

/** Starts a new page when `height` does not fit in this one. */
export function keepTogether(pen, height) {
  if (pen.y + height <= PAGE.height - PAGE.bottom) return;
  pen.doc.addPage();
  pen.y = PAGE.top;
}
