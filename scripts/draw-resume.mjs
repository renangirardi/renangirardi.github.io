// Draws one résumé PDF from what it says (`buildResumeContent`), and gives its
// bytes and number of pages. Writes no file.
import {
  COLORS,
  WEIGHT as weight,
  PAGE,
  PLAIN,
  SIDE,
  WIDTH,
  createPen,
  decorate,
  heightOf,
  keepTogether,
  widthOf,
  write,
} from "./resume-pdf-pen.mjs";
import {
  certificateBlock,
  degreeBlock,
  jobBlock,
  skillBlock,
} from "./resume-pdf-sections.mjs";

const full = { x: SIDE, width: WIDTH };
const NAME = {
  size: 30,
  weight: weight.heavy,
  color: COLORS.ink,
  leading: 0,
};
const TITLE = { size: 13, weight: weight.bold, color: COLORS.soft };
const LINK = { size: 9.5, weight: weight.medium, color: COLORS.link };
const HEADING = { size: 14.5, weight: weight.heavy, color: COLORS.ink };
const SUMMARY = {
  size: 9.8,
  weight: weight.regular,
  color: COLORS.ink,
  leading: 0.32,
};
const PAGE_NUMBER = { size: 8, weight: weight.medium, color: COLORS.soft };

function drawLinks(pen, [first, second]) {
  const width = widthOf(pen, first.text, LINK);
  const place = { x: SIDE, width: width + 4, link: first.url };
  write(pen, "P", first.text, LINK, place);
  const next = { x: SIDE + width + 22, width: 200, link: second.url };
  pen.y += write(pen, "P", second.text, LINK, next);
}

function drawHeader(pen, content) {
  pen.y += write(pen, "H1", content.name, NAME, full) + 2;
  pen.y += write(pen, "P", content.title, TITLE, full) + 4;
  drawLinks(pen, content.links);
  pen.y += 8;
  decorate(pen, (doc) => {
    doc.rect(SIDE, pen.y, WIDTH, 3).fill(COLORS.bar);
  });
  pen.y += 16;
}

// A heading goes to the next page together with its first block.
function drawSection(pen, heading, blocks, after) {
  const headingHeight = heightOf(pen, heading, HEADING, WIDTH) + 5;
  blocks.forEach((block, index) => {
    keepTogether(pen, block.height + (index === 0 ? headingHeight : 0));
    if (index === 0) {
      write(pen, "H2", heading, HEADING, full);
      pen.y += headingHeight;
    }
    block.draw();
  });
  pen.y += after;
}

function summaryBlock(pen, paragraph) {
  const height = heightOf(pen, paragraph, SUMMARY, WIDTH);
  const draw = () => {
    pen.y += write(pen, "P", paragraph, SUMMARY, full);
  };
  return { height, draw };
}

function drawSections(pen, content) {
  const { summary, experience, skills, education, certificates } = content;
  const blocks = (items, block) =>
    items.map((item, index) => block(pen, item, index));
  drawSection(pen, summary.heading, [summaryBlock(pen, summary.paragraph)], 13);
  drawSection(pen, experience.heading, blocks(experience.jobs, jobBlock), 6);
  drawSection(pen, skills.heading, blocks(skills.groups, skillBlock), 12);
  const degrees = blocks(education.degrees, degreeBlock);
  drawSection(pen, education.heading, degrees, 6);
  const groups = blocks(certificates.groups, certificateBlock);
  drawSection(pen, certificates.heading, groups, 0);
}

function drawPageNumbers(pen, numbers) {
  const { doc } = pen;
  const { count } = doc.bufferedPageRange();
  for (let page = 0; page < Math.min(count, numbers.length); page++) {
    doc.switchToPage(page);
    // Lets the number be written below the bottom margin.
    doc.page.margins.bottom = 0;
    decorate(
      pen,
      () => {
        doc.font(`w${PAGE_NUMBER.weight}`).fontSize(PAGE_NUMBER.size);
        doc.fillColor(PAGE_NUMBER.color);
        doc.text(numbers[page], SIDE, PAGE.height - 26, {
          ...PLAIN,
          width: WIDTH,
          align: "right",
          lineBreak: false,
        });
      },
      "Pagination",
    );
  }
  return count;
}

export async function drawResume(content) {
  const pen = createPen(content);
  drawHeader(pen, content);
  drawSections(pen, content);
  pen.root.end();
  const pages = drawPageNumbers(pen, content.pageNumbers);
  pen.doc.end();
  return { bytes: await pen.bytes, pages };
}
