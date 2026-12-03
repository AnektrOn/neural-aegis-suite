import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import { chooseExportPageBreaks } from "./exportDeepDivePagination";

/** Desktop landscape — readable when shared */
const DESKTOP_EXPORT_WIDTH_PX = 1280;
const EXPORT_SCALE = 2;
const MAX_CANVAS_TILE_HEIGHT_PX = 8000;
const REFLOW_MS = 700;

const CAPTURE_STYLE_ID = "deep-dive-jpeg-capture-styles";
/** Matches :root dark theme — hsl(200 35% 7%) */
const EXPORT_DARK_BG = "#0c1218";

/**
 * Dark-theme export palette on the report root.
 * Keeps the on-screen Neural & Ethereal look; only fixes html2canvas issues
 * (backdrop-blur, flip 3D, recharts sizing).
 */
const CAPTURE_CSS = `
  #deep-dive-report-export.deep-dive-jpeg-capture-active {
    --background: 200 35% 7%;
    --foreground: 24 48% 95%;
    --card: 201 28% 14%;
    --card-foreground: 24 48% 92%;
    --popover: 201 28% 15%;
    --popover-foreground: 24 48% 95%;
    --muted-foreground: 24 12% 78%;
    --muted-foreground-subtle: 24 10% 68%;
    --border: 201 28% 28%;
    --primary: 24 48% 65%;
    --primary-foreground: 200 35% 7%;
    --warning: 35 90% 60%;

    width: ${DESKTOP_EXPORT_WIDTH_PX}px !important;
    max-width: ${DESKTOP_EXPORT_WIDTH_PX}px !important;
    margin: 0 !important;
    padding: 32px 36px 48px !important;
    box-sizing: border-box !important;
    background: ${EXPORT_DARK_BG} !important;
    color: #f5ebe0 !important;
  }

  #deep-dive-report-export.deep-dive-jpeg-capture-active [data-export-hide],
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-export-hide,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .deep-dive-radar-tooltip,
  body.deep-dive-jpeg-capture-active [data-export-hide],
  body.deep-dive-jpeg-capture-active .visitor-report-sticky-bar {
    display: none !important;
  }

  #deep-dive-report-export.deep-dive-jpeg-capture-active * {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
    /* html2canvas paints box-shadow as opaque dark rectangles */
    box-shadow: none !important;
    text-shadow: none !important;
    filter: none !important;
  }

  /* Force readable body copy — hsl(var()) often collapses in html2canvas */
  #deep-dive-report-export.deep-dive-jpeg-capture-active,
  #deep-dive-report-export.deep-dive-jpeg-capture-active p,
  #deep-dive-report-export.deep-dive-jpeg-capture-active li,
  #deep-dive-report-export.deep-dive-jpeg-capture-active span,
  #deep-dive-report-export.deep-dive-jpeg-capture-active strong {
    color: #e8dccf !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active h1,
  #deep-dive-report-export.deep-dive-jpeg-capture-active h2,
  #deep-dive-report-export.deep-dive-jpeg-capture-active h3,
  #deep-dive-report-export.deep-dive-jpeg-capture-active h4 {
    color: #f7f0e6 !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .text-text-tertiary,
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="text-text-tertiary"] {
    color: #b9a994 !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .text-text-secondary,
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="text-text-secondary"] {
    color: #d8cbb8 !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .text-text-primary,
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="text-text-primary"] {
    color: #f7f0e6 !important;
  }

  /* Glass cards — solid dark surfaces (blur cannot be rasterized) */
  #deep-dive-report-export.deep-dive-jpeg-capture-active .neural-card,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .neural-card:hover,
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="backdrop-blur"]:not([class*="from-"]),
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="bg-white/"]:not([class*="from-"]) {
    background: #161f28 !important;
    border-color: rgba(255, 255, 255, 0.14) !important;
    box-shadow: none !important;
    transform: none !important;
    will-change: auto !important;
  }

  /* Archetype gradient cards — preserve accent glow on dark base */
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-indigo-"] {
    background: linear-gradient(to bottom right, rgba(99, 102, 241, 0.14), hsl(201 28% 12%)) !important;
    border-color: rgba(129, 140, 248, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-sky-"] {
    background: linear-gradient(to bottom right, rgba(56, 189, 248, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(56, 189, 248, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-emerald-"] {
    background: linear-gradient(to bottom right, rgba(52, 211, 153, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(52, 211, 153, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-rose-"] {
    background: linear-gradient(to bottom right, rgba(251, 113, 133, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(251, 113, 133, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-amber-"] {
    background: linear-gradient(to bottom right, rgba(251, 191, 36, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(251, 191, 36, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-fuchsia-"] {
    background: linear-gradient(to bottom right, rgba(232, 121, 249, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(232, 121, 249, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-teal-"] {
    background: linear-gradient(to bottom right, rgba(45, 212, 191, 0.12), hsl(201 28% 12%)) !important;
    border-color: rgba(45, 212, 191, 0.35) !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active [class*="from-white"] {
    background: linear-gradient(to bottom right, hsl(201 28% 16%), hsl(201 28% 11%)) !important;
  }

  /* Flip cards — both faces stacked (html2canvas breaks 3D) */
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-card {
    perspective: none !important;
    min-height: auto !important;
    height: auto !important;
    cursor: default !important;
    margin-bottom: 12px !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-card-inner {
    transform: none !important;
    transform-style: flat !important;
    height: auto !important;
    min-height: 0 !important;
    position: static !important;
    display: flex !important;
    flex-direction: column !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face-back {
    position: relative !important;
    inset: auto !important;
    transform: none !important;
    backface-visibility: visible !important;
    -webkit-backface-visibility: visible !important;
    overflow: visible !important;
    height: auto !important;
    min-height: 0 !important;
    display: block !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face > *,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face-back > * {
    -webkit-backface-visibility: visible !important;
    backface-visibility: visible !important;
    height: auto !important;
    min-height: 0 !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face-back {
    border-top: 2px dashed hsl(201 28% 28%) !important;
    padding-top: 14px !important;
    margin-top: 8px !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .flip-face-back::before {
    content: "Verso";
    display: block;
    font-size: 9px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: hsl(24 10% 52%);
    margin-bottom: 8px;
    font-family: system-ui, sans-serif;
  }

  /* Radar host — full export width, no transform layer */
  #deep-dive-report-export.deep-dive-jpeg-capture-active .deep-dive-radar-host {
    width: ${DESKTOP_EXPORT_WIDTH_PX - 120}px !important;
    height: 420px !important;
    max-width: none !important;
    overflow: visible !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .recharts-responsive-container,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .recharts-wrapper {
    width: ${DESKTOP_EXPORT_WIDTH_PX - 120}px !important;
    height: 420px !important;
    max-width: none !important;
    margin: 0 auto !important;
    overflow: visible !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .recharts-surface {
    overflow: visible !important;
  }
  #deep-dive-report-export.deep-dive-jpeg-capture-active .recharts-polar-grid-angle line,
  #deep-dive-report-export.deep-dive-jpeg-capture-active .recharts-polar-grid-concentric path {
    stroke: rgba(255, 255, 255, 0.22) !important;
  }

  /* Tab panels — show all sections when still in tabs mode */
  #deep-dive-report-export.deep-dive-jpeg-capture-active [role="tabpanel"][hidden],
  #deep-dive-report-export.deep-dive-jpeg-capture-active [role="tabpanel"][data-state="inactive"] {
    display: block !important;
    margin-top: 2.5rem !important;
    padding-top: 1.5rem !important;
    border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
    opacity: 1 !important;
    height: auto !important;
    overflow: visible !important;
  }
`;

function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function triggerDownload(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function injectCaptureStyles(): void {
  if (document.getElementById(CAPTURE_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = CAPTURE_STYLE_ID;
  style.textContent = CAPTURE_CSS;
  document.head.appendChild(style);
}

function removeCaptureStyles(): void {
  document.getElementById(CAPTURE_STYLE_ID)?.remove();
}

function stackFlipCardFaces(root: HTMLElement): void {
  root.querySelectorAll(".flip-card").forEach((cardEl) => {
    const card = cardEl as HTMLElement;
    card.classList.remove("is-flipped");
    const inner = card.querySelector(".flip-card-inner") as HTMLElement | null;
    if (inner) {
      inner.style.transform = "none";
      inner.style.transformStyle = "flat";
      inner.style.height = "auto";
      inner.style.minHeight = "0";
      inner.style.position = "static";
      inner.style.display = "flex";
      inner.style.flexDirection = "column";
    }
    card.querySelectorAll(".flip-face, .flip-face-back").forEach((face) => {
      const f = face as HTMLElement;
      f.style.position = "relative";
      f.style.inset = "auto";
      f.style.transform = "none";
      f.style.backfaceVisibility = "visible";
      f.style.height = "auto";
      f.style.minHeight = "0";
      f.style.display = "block";
      f.querySelectorAll(":scope > *").forEach((child) => {
        const c = child as HTMLElement;
        c.style.backfaceVisibility = "visible";
        c.style.height = "auto";
        c.style.minHeight = "0";
      });
    });
    card.style.perspective = "none";
    card.style.minHeight = "auto";
    card.style.height = "auto";
  });
}

/** Sync Recharts SVG dimensions to avoid polygon/grid misalignment in html2canvas. */
function syncRechartsDimensions(root: HTMLElement): void {
  const chartWidth = DESKTOP_EXPORT_WIDTH_PX - 120;
  root.querySelectorAll(".deep-dive-radar-host").forEach((el) => {
    const host = el as HTMLElement;
    host.style.width = `${chartWidth}px`;
    host.style.height = "420px";
  });
  root.querySelectorAll(".recharts-responsive-container, .recharts-wrapper").forEach((el) => {
    const box = el as HTMLElement;
    box.style.width = `${chartWidth}px`;
    box.style.height = "420px";
    box.style.maxWidth = "none";
    box.style.overflow = "visible";
  });
  root.querySelectorAll(".recharts-surface").forEach((el) => {
    const svg = el as SVGSVGElement;
    const rect = svg.getBoundingClientRect();
    const w = Math.round(rect.width || chartWidth);
    const h = Math.round(rect.height || 420);
    svg.setAttribute("width", String(w));
    svg.setAttribute("height", String(h));
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.style.width = `${w}px`;
    svg.style.height = `${h}px`;
    svg.style.maxWidth = "none";
    svg.style.overflow = "visible";
  });
}

function applyCloneExportPrep(doc: Document): void {
  const cloneStyle = doc.createElement("style");
  cloneStyle.textContent = CAPTURE_CSS;
  doc.head.appendChild(cloneStyle);
  doc.body?.classList.add("deep-dive-jpeg-capture-active");
  const root = doc.getElementById("deep-dive-report-export");
  if (!root) return;
  root.classList.add("deep-dive-jpeg-capture-active");
  stackFlipCardFaces(root as HTMLElement);
  syncRechartsDimensions(root as HTMLElement);
}

async function waitForLayout(): Promise<void> {
  window.dispatchEvent(new Event("resize"));
  await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  await new Promise<void>((r) => setTimeout(r, REFLOW_MS));
}

function unlockParentLayout(source: HTMLElement): (() => void) | null {
  const parent = source.parentElement;
  if (!parent) return null;
  const prev = {
    maxWidth: parent.style.maxWidth,
    overflow: parent.style.overflow,
    width: parent.style.width,
  };
  parent.style.maxWidth = "none";
  parent.style.overflow = "visible";
  parent.style.width = `${DESKTOP_EXPORT_WIDTH_PX}px`;
  return () => {
    parent.style.maxWidth = prev.maxWidth;
    parent.style.overflow = prev.overflow;
    parent.style.width = prev.width;
  };
}

interface CapturedReport {
  tiles: HTMLCanvasElement[];
  /** Safe page-boundary offsets in CSS pixels, measured after all tabs are visible. */
  pageBreakCandidates: number[];
}

function measurePageBreakCandidates(source: HTMLElement): number[] {
  const rootRect = source.getBoundingClientRect();
  const totalHeight = Math.max(source.scrollHeight, source.offsetHeight);
  const blocks = source.querySelectorAll(
    "[data-export-avoid-break], .deep-dive-hero, .deep-dive-section, .neural-card, .flip-card, .flip-face, .flip-face-back",
  );
  const candidates = [rootRect.height];

  blocks.forEach((block) => {
    const rect = block.getBoundingClientRect();
    if (rect.height <= 0) return;
    const bottom = rect.bottom - rootRect.top + 8;
    if (bottom > 0 && bottom < totalHeight) candidates.push(bottom);
  });

  return candidates;
}

async function captureReport(source: HTMLElement): Promise<CapturedReport> {
  injectCaptureStyles();
  document.body.classList.add("deep-dive-jpeg-capture-active");
  source.classList.add("deep-dive-jpeg-capture-active");
  stackFlipCardFaces(source);
  syncRechartsDimensions(source);

  const scrollY = window.scrollY;
  const restoreParent = unlockParentLayout(source);
  window.scrollTo(0, 0);

  try {
    if (document.fonts?.ready) await document.fonts.ready;
    await waitForLayout();
    syncRechartsDimensions(source);
    await waitForLayout();

    const totalHeight = Math.max(source.scrollHeight, source.offsetHeight);
    const pageBreakCandidates = measurePageBreakCandidates(source);
    const width = DESKTOP_EXPORT_WIDTH_PX;
    const tiles: HTMLCanvasElement[] = [];

    for (let y = 0; y < totalHeight; y += MAX_CANVAS_TILE_HEIGHT_PX) {
      const tileHeight = Math.min(MAX_CANVAS_TILE_HEIGHT_PX, totalHeight - y);
      const tile = await html2canvas(source, {
        backgroundColor: EXPORT_DARK_BG,
        scale: EXPORT_SCALE,
        useCORS: true,
        logging: false,
        allowTaint: false,
        scrollX: 0,
        scrollY: -window.scrollY,
        x: 0,
        y,
        width,
        height: tileHeight,
        windowWidth: width,
        windowHeight: totalHeight,
        onclone: applyCloneExportPrep,
        ignoreElements: (el) =>
          el instanceof HTMLElement &&
          (el.hasAttribute("data-export-hide") ||
            el.classList.contains("visitor-report-sticky-bar") ||
            el.classList.contains("deep-dive-radar-tooltip")),
      });
      tiles.push(tile);
    }

    return { tiles, pageBreakCandidates };
  } finally {
    restoreParent?.();
    source.classList.remove("deep-dive-jpeg-capture-active");
    document.body.classList.remove("deep-dive-jpeg-capture-active");
    removeCaptureStyles();
    window.scrollTo(0, scrollY);
  }
}

function buildExportFilename(stem: string, kind: string, ext: string, part?: number): string {
  const date = new Date().toISOString().slice(0, 10);
  const safe = slugify(stem) || "deep-dive";
  const suffix = part != null ? `-part-${part}` : "";
  return `aegis-deepdive-${kind}-${safe}-${date}${suffix}.${ext}`;
}

function stitchTiles(tiles: HTMLCanvasElement[]): HTMLCanvasElement {
  if (tiles.length === 1) return tiles[0];
  const width = tiles[0].width;
  const totalHeight = tiles.reduce((sum, t) => sum + t.height, 0);
  const stitched = document.createElement("canvas");
  stitched.width = width;
  stitched.height = totalHeight;
  const ctx = stitched.getContext("2d")!;
  ctx.fillStyle = EXPORT_DARK_BG;
  ctx.fillRect(0, 0, width, totalHeight);
  let offsetY = 0;
  for (const tile of tiles) {
    ctx.drawImage(tile, 0, offsetY);
    offsetY += tile.height;
  }
  return stitched;
}

function canvasToPagedPdf(
  canvas: HTMLCanvasElement,
  pdf: jsPDF,
  profileLabel: string,
  kind: "user" | "admin",
  isFR: boolean,
  pageBreakCandidates: number[],
): void {
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const marginX = 10;
  const contentY = 16;
  const footerY = pageH - 10;
  const contentW = pageW - marginX * 2;
  const contentH = footerY - contentY - 4;
  const scale = canvas.width / DESKTOP_EXPORT_WIDTH_PX;
  const totalHeightCss = canvas.height / scale;
  const pageHeightCss = DESKTOP_EXPORT_WIDTH_PX * (contentH / contentW);
  const breaks = chooseExportPageBreaks(totalHeightCss, pageHeightCss, pageBreakCandidates);
  const totalPages = breaks.length - 1;
  const reportType = kind === "admin"
    ? (isFR ? "LECTURE ADMIN" : "ADMIN READING")
    : (isFR ? "RAPPORT PERSONNEL" : "PERSONAL REPORT");

  pdf.setProperties({
    title: `AEGIS — Deep Dive — ${profileLabel}`,
    subject: reportType,
    creator: "AEGIS",
  });

  for (let page = 0; page < totalPages; page++) {
    if (page > 0) pdf.addPage();
    pdf.setFillColor(12, 18, 24);
    pdf.rect(0, 0, pageW, pageH, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(7);
    pdf.setTextColor(212, 175, 55);
    pdf.text("AEGIS  /  DEEP DIVE", marginX, 8);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(185, 169, 148);
    pdf.text(reportType, pageW - marginX, 8, { align: "right" });
    pdf.setDrawColor(60, 66, 70);
    pdf.line(marginX, 11, pageW - marginX, 11);

    const srcY = Math.round(breaks[page] * scale);
    const srcH = Math.min(
      Math.round((breaks[page + 1] - breaks[page]) * scale),
      canvas.height - srcY,
    );
    const slice = document.createElement("canvas");
    slice.width = canvas.width;
    slice.height = Math.max(1, srcH);
    const ctx = slice.getContext("2d")!;
    ctx.fillStyle = EXPORT_DARK_BG;
    ctx.fillRect(0, 0, slice.width, slice.height);
    ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

    const renderHmm = (srcH / canvas.width) * contentW;
    pdf.addImage(
      slice.toDataURL("image/jpeg", 0.92),
      "JPEG",
      marginX,
      contentY,
      contentW,
      renderHmm,
      undefined,
      "FAST",
    );

    pdf.setDrawColor(60, 66, 70);
    pdf.line(marginX, footerY - 3, pageW - marginX, footerY - 3);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(185, 169, 148);
    pdf.text(profileLabel, marginX, footerY + 1, { maxWidth: contentW - 30 });
    pdf.text(`${page + 1} / ${totalPages}`, pageW - marginX, footerY + 1, { align: "right" });
  }
}

export interface DeepDiveVisualExportOpts {
  kind?: "user" | "admin";
  isFR?: boolean;
}

export async function exportDeepDivePng(
  element: HTMLElement,
  profileLabel: string,
  opts: DeepDiveVisualExportOpts = {},
): Promise<void> {
  const kind = opts.kind ?? "user";
  const { tiles } = await captureReport(element);

  if (tiles.length === 1) {
    triggerDownload(
      tiles[0].toDataURL("image/png"),
      buildExportFilename(profileLabel, kind, "png"),
    );
    return;
  }

  tiles.forEach((canvas, idx) => {
    triggerDownload(
      canvas.toDataURL("image/png"),
      buildExportFilename(profileLabel, kind, "png", idx + 1),
    );
  });
}

export async function exportDeepDiveVisualPdf(
  element: HTMLElement,
  profileLabel: string,
  opts: DeepDiveVisualExportOpts = {},
): Promise<void> {
  const kind = opts.kind ?? "user";
  const { tiles, pageBreakCandidates } = await captureReport(element);
  const stitched = stitchTiles(tiles);
  const pdf = new jsPDF("p", "mm", "a4", true);
  canvasToPagedPdf(
    stitched,
    pdf,
    profileLabel,
    kind,
    opts.isFR ?? true,
    pageBreakCandidates,
  );
  pdf.save(buildExportFilename(profileLabel, kind, "pdf"));
}

export async function exportDeepDiveJpeg(
  element: HTMLElement,
  profileLabel: string,
  opts: DeepDiveVisualExportOpts = {},
): Promise<void> {
  const kind = opts.kind ?? "user";
  const { tiles } = await captureReport(element);

  if (tiles.length === 1) {
    triggerDownload(
      tiles[0].toDataURL("image/jpeg", 0.94),
      buildExportFilename(profileLabel, kind, "jpg"),
    );
    return;
  }

  tiles.forEach((canvas, idx) => {
    triggerDownload(
      canvas.toDataURL("image/jpeg", 0.94),
      buildExportFilename(profileLabel, kind, "jpg", idx + 1),
    );
  });
}
