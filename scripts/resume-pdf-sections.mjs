// The sections of the résumé PDF. Each one is a list of blocks, and a block is
// never split between pages: `height` is what it takes, `draw` writes it.
import {
  COLORS,
  WEIGHT as weight,
  SIDE,
  WIDTH,
  decorate,
  heightOf,
  write,
  writeCertificate,
} from "./resume-pdf-pen.mjs";

// The column of periods and group names, and the one of the content.
const ASIDE = 108;
const GAP = 10;
const COLUMN = WIDTH - ASIDE - GAP;
const COLUMN_X = SIDE + ASIDE + GAP;
const BULLET = 10;
const RULE = 8;

const style = (size, fontWeight, color, leading) => ({
  size,
  weight: fontWeight,
  color,
  leading,
});
const DATE = style(9, weight.medium, COLORS.soft);
const ROLE = style(10.8, weight.bold, COLORS.ink);
const DID = style(9.5, weight.regular, COLORS.ink, 0.27);
const TECHNOLOGIES = style(8.8, weight.medium, COLORS.soft);
const GROUP = style(9.5, weight.bold, COLORS.ink);
const ITEMS = style(9.5, weight.regular, COLORS.ink, 0.27);
const INSTITUTION = style(9.5, weight.regular, COLORS.ink);
const CERTIFICATE = style(9.1, weight.medium, COLORS.link, 0.2);
const ISSUED = style(9.1, weight.regular, COLORS.soft);

function rule(pen) {
  decorate(pen, (doc) => {
    doc
      .moveTo(SIDE, pen.y)
      .lineTo(SIDE + WIDTH, pen.y)
      .lineWidth(0.7)
      .stroke(COLORS.line);
  });
  pen.y += RULE;
}

// How much taller than one line a title is, when it wraps.
function extraLines(pen, text, textStyle, width) {
  return (
    heightOf(pen, text, textStyle, width) - heightOf(pen, "x", textStyle, width)
  );
}

function drawBullet(pen, text) {
  decorate(pen, (doc) => {
    doc.circle(COLUMN_X + 2, pen.y + 6, 1.3).fill(COLORS.soft);
  });
  const place = { x: COLUMN_X + BULLET, width: COLUMN - BULLET };
  write(pen, "P", text, DID, place);
}

export function jobBlock(pen, job) {
  const roleHeight = 17 + extraLines(pen, job.role, ROLE, COLUMN);
  const didHeights = job.did.map(
    (text) => heightOf(pen, text, DID, COLUMN - BULLET) + 2,
  );
  const didHeight = didHeights.reduce((total, height) => total + height, 0);
  const technologiesHeight = heightOf(
    pen,
    job.technologies,
    TECHNOLOGIES,
    COLUMN,
  );
  const draw = () => {
    rule(pen);
    const aside = { x: SIDE, y: pen.y + 1.5, width: ASIDE };
    write(pen, "P", job.period, DATE, aside);
    write(pen, "H3", job.role, ROLE, { x: COLUMN_X, width: COLUMN });
    pen.y += roleHeight;
    job.did.forEach((text, index) => {
      drawBullet(pen, text);
      pen.y += didHeights[index];
    });
    pen.y += 1;
    const place = { x: COLUMN_X, width: COLUMN };
    pen.y += write(pen, "P", job.technologies, TECHNOLOGIES, place) + 8;
  };
  const height = RULE + roleHeight + didHeight + 1 + technologiesHeight + 8;
  return { height, draw };
}

export function skillBlock(pen, group, index) {
  const nameWidth = ASIDE + GAP;
  const row =
    Math.max(
      heightOf(pen, group.items, ITEMS, COLUMN),
      heightOf(pen, group.name, GROUP, nameWidth),
    ) + 4;
  const above = index === 0 ? RULE : 0;
  const draw = () => {
    if (above) rule(pen);
    write(pen, "H3", group.name, GROUP, { x: SIDE, width: nameWidth });
    write(pen, "P", group.items, ITEMS, { x: COLUMN_X, width: COLUMN });
    pen.y += row;
  };
  return { height: above + row, draw };
}

export function degreeBlock(pen, degree) {
  const column = { x: COLUMN_X, width: COLUMN };
  const height =
    RULE +
    heightOf(pen, degree.course, ROLE, COLUMN) +
    1 +
    heightOf(pen, degree.institution, INSTITUTION, COLUMN) +
    7;
  const draw = () => {
    rule(pen);
    const aside = { x: SIDE, y: pen.y + 1.5, width: ASIDE };
    write(pen, "P", degree.years, DATE, aside);
    pen.y += write(pen, "H3", degree.course, ROLE, column) + 1;
    pen.y += write(pen, "P", degree.institution, INSTITUTION, column) + 7;
  };
  return { height, draw };
}

export function certificateBlock(pen, group, index) {
  const heights = group.certificates.map(
    ({ name, issued }) => heightOf(pen, name + issued, CERTIFICATE, COLUMN) + 2,
  );
  const list = Math.max(
    heights.reduce((total, height) => total + height, 0),
    heightOf(pen, group.name, GROUP, ASIDE),
  );
  const above = index === 0 ? RULE : 0;
  const draw = () => {
    if (above) rule(pen);
    const top = pen.y;
    write(pen, "H3", group.name, GROUP, { x: SIDE, width: ASIDE });
    group.certificates.forEach((certificate, position) => {
      const place = { x: COLUMN_X, width: COLUMN };
      writeCertificate(pen, certificate, CERTIFICATE, ISSUED, place);
      pen.y += heights[position];
    });
    pen.y = top + list + 2.5;
  };
  return { height: above + list + 2.5, draw };
}
