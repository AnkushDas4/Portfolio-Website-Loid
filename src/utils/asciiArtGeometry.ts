export interface AsciiRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AsciiArtLayout {
  width: number;
  height: number;
  cols: number;
  rows: number;
  rects: AsciiRect[];
  pathData: string;
}

export const ASCII_CELL_WIDTH = 12;
export const ASCII_CELL_HEIGHT = 21;

export const LOID_ASCII_LINES = [
  '██╗      ██████╗ ██╗██████╗ ',
  '██║     ██╔═══██╗██║██╔══██╗',
  '██║     ██║   ██║██║██║  ██║',
  '██║     ██║   ██║██║██║  ██║',
  '███████╗╚██████╔╝██║██████╔╝',
  '╚══════╝ ╚═════╝ ╚═╝╚═════╝ ',
] as const;

export const SEDNIUM_ASCII_LINES = [
  '███████╗███████╗██████╗ ███╗   ██╗██╗██╗   ██╗███╗   ███╗',
  '██╔════╝██╔════╝██╔══██╗████╗  ██║██║██║   ██║████╗ ████║',
  '███████╗█████╗  ██║  ██║██╔██╗ ██║██║██║   ██║██╔████╔██║',
  '╚════██║██╔══╝  ██║  ██║██║╚██╗██║██║██║   ██║██║╚██╔╝██║',
  '███████║███████╗██████╔╝██║ ╚████║██║╚██████╔╝██║ ╚═╝ ██║',
  '╚══════╝╚══════╝╚═════╝ ╚═╝  ╚═══╝╚═╝ ╚═════╝ ╚═╝     ╚═╝',
] as const;

// Double-line stroke thickness and coordinates inside a 12x21 monospace cell.
const STROKE = 1.9;
const BLEED = 0.3;

// Horizontal double bars (centered around y = 10.5)
const H_TOP_Y = 6.6;
const H_BOT_Y = 12.5;

// Vertical double bars (centered around x = 6)
const V_LEFT_X = 2.6;
const V_RIGHT_X = 7.5;

function pushBoxCharGeometry(rects: AsciiRect[], char: string, col: number, row: number): void {
  const x = col * ASCII_CELL_WIDTH;
  const y = row * ASCII_CELL_HEIGHT;

  switch (char) {
    case '═':
      rects.push(
        {
          x: x - BLEED,
          y: y + H_TOP_Y,
          width: ASCII_CELL_WIDTH + BLEED * 2,
          height: STROKE,
        },
        {
          x: x - BLEED,
          y: y + H_BOT_Y,
          width: ASCII_CELL_WIDTH + BLEED * 2,
          height: STROKE,
        }
      );
      return;

    case '║':
      rects.push(
        {
          x: x + V_LEFT_X,
          y: y - BLEED,
          width: STROKE,
          height: ASCII_CELL_HEIGHT + BLEED * 2,
        },
        {
          x: x + V_RIGHT_X,
          y: y - BLEED,
          width: STROKE,
          height: ASCII_CELL_HEIGHT + BLEED * 2,
        }
      );
      return;

    case '╔':
      rects.push(
        {
          x: x + V_LEFT_X,
          y: y + H_TOP_Y,
          width: ASCII_CELL_WIDTH - V_LEFT_X + BLEED,
          height: STROKE,
        },
        {
          x: x + V_LEFT_X,
          y: y + H_TOP_Y,
          width: STROKE,
          height: ASCII_CELL_HEIGHT - H_TOP_Y + BLEED,
        },
        {
          x: x + V_RIGHT_X,
          y: y + H_BOT_Y,
          width: ASCII_CELL_WIDTH - V_RIGHT_X + BLEED,
          height: STROKE,
        },
        {
          x: x + V_RIGHT_X,
          y: y + H_BOT_Y,
          width: STROKE,
          height: ASCII_CELL_HEIGHT - H_BOT_Y + BLEED,
        }
      );
      return;

    case '╗':
      rects.push(
        {
          x: x - BLEED,
          y: y + H_TOP_Y,
          width: V_RIGHT_X + STROKE + BLEED,
          height: STROKE,
        },
        {
          x: x + V_RIGHT_X,
          y: y + H_TOP_Y,
          width: STROKE,
          height: ASCII_CELL_HEIGHT - H_TOP_Y + BLEED,
        },
        {
          x: x - BLEED,
          y: y + H_BOT_Y,
          width: V_LEFT_X + STROKE + BLEED,
          height: STROKE,
        },
        {
          x: x + V_LEFT_X,
          y: y + H_BOT_Y,
          width: STROKE,
          height: ASCII_CELL_HEIGHT - H_BOT_Y + BLEED,
        }
      );
      return;

    case '╚':
      rects.push(
        {
          x: x + V_LEFT_X,
          y: y + H_BOT_Y,
          width: ASCII_CELL_WIDTH - V_LEFT_X + BLEED,
          height: STROKE,
        },
        {
          x: x + V_LEFT_X,
          y: y - BLEED,
          width: STROKE,
          height: H_BOT_Y + STROKE + BLEED,
        },
        {
          x: x + V_RIGHT_X,
          y: y + H_TOP_Y,
          width: ASCII_CELL_WIDTH - V_RIGHT_X + BLEED,
          height: STROKE,
        },
        {
          x: x + V_RIGHT_X,
          y: y - BLEED,
          width: STROKE,
          height: H_TOP_Y + STROKE + BLEED,
        }
      );
      return;

    case '╝':
      rects.push(
        {
          x: x - BLEED,
          y: y + H_BOT_Y,
          width: V_RIGHT_X + STROKE + BLEED,
          height: STROKE,
        },
        {
          x: x + V_RIGHT_X,
          y: y - BLEED,
          width: STROKE,
          height: H_BOT_Y + STROKE + BLEED,
        },
        {
          x: x - BLEED,
          y: y + H_TOP_Y,
          width: V_LEFT_X + STROKE + BLEED,
          height: STROKE,
        },
        {
          x: x + V_LEFT_X,
          y: y - BLEED,
          width: STROKE,
          height: H_TOP_Y + STROKE + BLEED,
        }
      );
      return;

    default:
      return;
  }
}

function roundCoord(n: number): string {
  return Number(n.toFixed(2)).toString();
}

interface RowSpan {
  x: number;
  width: number;
  y: number;
  height: number;
}

/**
 * Converts a fixed-grid box-drawing & block-element ASCII matrix into a single
 * merged SVG path so every row aligns identically across all browsers with
 * zero per-cell seams or grain.
 */
export function buildAsciiArtLayout(lines: readonly string[]): AsciiArtLayout {
  const rows = lines.length;
  const cols = lines.reduce((max, line) => Math.max(max, line.length), 0);
  const rects: AsciiRect[] = [];
  const rowSpans: RowSpan[][] = [];

  for (let row = 0; row < rows; row++) {
    const line = lines[row];
    const spansInRow: RowSpan[] = [];
    let col = 0;
    while (col < line.length) {
      if (line[col] === '█') {
        const startCol = col;
        while (col < line.length && line[col] === '█') {
          col++;
        }
        spansInRow.push({
          x: startCol * ASCII_CELL_WIDTH,
          width: (col - startCol) * ASCII_CELL_WIDTH,
          y: row * ASCII_CELL_HEIGHT,
          height: ASCII_CELL_HEIGHT,
        });
      } else {
        if (line[col] !== ' ') {
          pushBoxCharGeometry(rects, line[col], col, row);
        }
        col++;
      }
    }
    rowSpans.push(spansInRow);
  }

  // Merge vertically consecutive block spans sharing identical (x, width)
  // so tall solid stems (L, O, I, D, S, E, N, U, M) render as a single rect.
  const active = new Map<string, AsciiRect>();
  const mergedBlocks: AsciiRect[] = [];

  for (let row = 0; row < rows; row++) {
    const nextActive = new Map<string, AsciiRect>();
    for (const span of rowSpans[row]) {
      const key = `${span.x}:${span.width}`;
      const existing = active.get(key);
      if (existing) {
        existing.height += span.height;
        nextActive.set(key, existing);
        active.delete(key);
      } else {
        const rect: AsciiRect = { ...span };
        nextActive.set(key, rect);
        mergedBlocks.push(rect);
      }
    }
    active.clear();
    for (const [k, v] of nextActive) {
      active.set(k, v);
    }
  }

  // Push merged blocks plus box-drawing strokes together, bleeding touching unmerged edges
  for (const block of mergedBlocks) {
    const startRow = Math.round(block.y / ASCII_CELL_HEIGHT);
    const endRow = Math.round((block.y + block.height) / ASCII_CELL_HEIGHT) - 1;
    const touchesAbove =
      startRow > 0 &&
      rowSpans[startRow - 1].some(
        (s) => s.x < block.x + block.width && s.x + s.width > block.x
      );
    const touchesBelow =
      endRow < rows - 1 &&
      rowSpans[endRow + 1].some(
        (s) => s.x < block.x + block.width && s.x + s.width > block.x
      );
    if (touchesAbove) {
      block.y -= BLEED;
      block.height += BLEED;
    }
    if (touchesBelow) {
      block.height += BLEED;
    }
  }

  const allRects = [...mergedBlocks, ...rects];

  const pathData = allRects
    .map(
      (r) =>
        `M${roundCoord(r.x)} ${roundCoord(r.y)}h${roundCoord(r.width)}v${roundCoord(r.height)}h-${roundCoord(r.width)}Z`
    )
    .join('');

  return {
    width: cols * ASCII_CELL_WIDTH,
    height: rows * ASCII_CELL_HEIGHT,
    cols,
    rows,
    rects: allRects,
    pathData,
  };
}
