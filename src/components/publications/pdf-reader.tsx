"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getDocument, GlobalWorkerOptions, TextLayer as PdfTextLayer } from "pdfjs-dist";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

/**
 * Locally bundled PDF.js worker and font data (public/pdfjs/). The reader
 * presents the manuscript read-only: rendering, navigation, zoom, and an
 * accessible text layer only; no editing or annotation controls. The PDF
 * itself is never copied into this repository: the reader streams the exact
 * public, commit-pinned bytes from the research repository.
 */
GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
const STANDARD_FONT_DATA_URL = "/pdfjs/standard_fonts/";

interface PdfReaderProps {
  /** Commit-pinned public PDF URL (verified checksum). */
  src: string;
  /** Direct GitHub link to the same PDF as a fallback destination. */
  fallbackHref: string;
  fallbackLabel?: string;
  /** Document title for accessible labeling. */
  title: string;
  /** Expected page count, displayed while loading resolves the real count. */
  expectedPages?: number;
}

type LoadStatus = "loading" | "ready" | "error";

const ZOOM_MIN = 50;
const ZOOM_MAX = 400;

/**
 * Read-only manuscript viewer for a public PDF. One page renders at a time
 * (lazy rendering); switching pages or zoom cancels the in-flight render.
 * Controls are keyboard accessible and the canvas carries an accessible
 * text layer where the browser supports it.
 */
export function PdfReader({ src, fallbackHref, fallbackLabel = "Open the PDF directly", title, expectedPages }: PdfReaderProps) {
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ loaded: number; total: number } | null>(null);
  const [numPages, setNumPages] = useState(expectedPages ?? 0);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [mode, setMode] = useState<"fit" | "zoom">("fit");
  const [zoomPct, setZoomPct] = useState(100);
  const [stageWidth, setStageWidth] = useState(0);
  const [reloadKey, setReloadKey] = useState(0);

  const docRef = useRef<PDFDocumentProxy | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // ---------------------------------------------------------------- load
  // Initial status is "loading"; retries reset the transient load state in
  // their event handler and bump the reload key, so this effect only starts
  // the asynchronous load and never calls setState synchronously.
  useEffect(() => {
    let cancelled = false;

    const loadingTask = getDocument({
      url: src,
      withCredentials: false,
      isEvalSupported: false,
      standardFontDataUrl: STANDARD_FONT_DATA_URL,
    });
    loadingTask.onProgress = ({ loaded, total }: { loaded: number; total: number }) => {
      if (!cancelled) setProgress({ loaded, total });
    };

    loadingTask.promise.then(
      (doc) => {
        if (cancelled) {
          void doc.destroy();
          return;
        }
        docRef.current = doc;
        setNumPages(doc.numPages);
        setPageNumber(1);
        setPageInput("1");
        setStatus("ready");
      },
      (error) => {
        if (cancelled) return;
        setStatus("error");
        setErrorMessage(error instanceof Error ? error.message : String(error));
      },
    );

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [src, reloadKey]);

  // ---------------------------------------------------------------- stage size
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setStageWidth(Math.max(0, Math.floor(width)));
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [status]);

  // ---------------------------------------------------------------- render page
  useEffect(() => {
    if (status !== "ready") return;
    let cancelled = false;

    const renderPage = async () => {
      const doc = docRef.current;
      const canvas = canvasRef.current;
      const textContainer = textLayerRef.current;
      if (!doc || !canvas) return;

      renderTaskRef.current?.cancel();
      const page = await doc.getPage(pageNumber);
      if (cancelled) return;

      const base = page.getViewport({ scale: 1 });
      const fitScale = stageWidth > 0 ? stageWidth / base.width : 1;
      const scale = mode === "fit" ? fitScale : fitScale * (zoomPct / 100);
      const viewport = page.getViewport({ scale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      canvas.setAttribute("aria-label", `${title}, page ${pageNumber} of ${doc.numPages}`);

      const context = canvas.getContext("2d");
      if (!context) return;
      const task = page.render({
        canvasContext: context,
        viewport,
        transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
      });
      renderTaskRef.current = task;
      try {
        await task.promise;
      } catch {
        return; // cancelled or failed render: the next effect run replaces it
      }
      if (cancelled) return;

      // Accessible text layer (transparent text aligned over the canvas).
      if (textContainer) {
        textContainer.replaceChildren();
        textContainer.style.setProperty("--scale-factor", String(viewport.scale));
        try {
          const textContent = await page.getTextContent();
          if (cancelled) return;
          const layer = new PdfTextLayer({
            textContentSource: textContent,
            container: textContainer,
            viewport,
          });
          await layer.render();
        } catch {
          // Text layer is best-effort: the rendered page remains readable.
        }
      }
    };

    void renderPage();

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [status, pageNumber, mode, zoomPct, stageWidth, title]);

  // ---------------------------------------------------------------- controls
  const goToPage = useCallback(
    (next: number) => {
      const clamped = Math.min(Math.max(1, Math.round(next)), Math.max(1, numPages));
      setPageNumber(clamped);
      setPageInput(String(clamped));
    },
    [numPages],
  );

  const previousPage = useCallback(() => goToPage(pageNumber - 1), [goToPage, pageNumber]);
  const nextPage = useCallback(() => goToPage(pageNumber + 1), [goToPage, pageNumber]);

  const zoomIn = useCallback(() => {
    setMode("zoom");
    setZoomPct((z) => Math.min(ZOOM_MAX, Math.round(z * 1.25)));
  }, []);
  const zoomOut = useCallback(() => {
    setMode("zoom");
    setZoomPct((z) => Math.max(ZOOM_MIN, Math.round(z / 1.25)));
  }, []);
  const fitWidth = useCallback(() => {
    setMode("fit");
    setZoomPct(100);
  }, []);

  const handleStageKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      if (target instanceof HTMLInputElement || target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement) {
        return; // interactive controls manage their own keys
      }
      switch (event.key) {
        case "ArrowLeft":
        case "PageUp":
          event.preventDefault();
          previousPage();
          break;
        case "ArrowRight":
        case "PageDown":
          event.preventDefault();
          nextPage();
          break;
        case "Home":
          if (numPages > 0) {
            event.preventDefault();
            goToPage(1);
          }
          break;
        case "End":
          if (numPages > 0) {
            event.preventDefault();
            goToPage(numPages);
          }
          break;
        case "+":
        case "=":
          event.preventDefault();
          zoomIn();
          break;
        case "-":
          event.preventDefault();
          zoomOut();
          break;
        case "0":
        case "f":
        case "F":
          event.preventDefault();
          fitWidth();
          break;
        default:
          break;
      }
    },
    [goToPage, nextPage, numPages, previousPage, zoomIn, zoomOut, fitWidth],
  );

  const submitPageInput = () => {
    const parsed = Number.parseInt(pageInput, 10);
    if (Number.isFinite(parsed)) goToPage(parsed);
    else setPageInput(String(pageNumber));
  };

  const progressPct =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.loaded / progress.total) * 100))
      : null;

  const toolbarButton =
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="rounded-[1.35rem] border border-line bg-surface shadow-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-line/70 p-3 sm:p-4">
        <div className="flex items-center gap-1.5">
          <button type="button" className={toolbarButton} onClick={previousPage} disabled={pageNumber <= 1} aria-label="Previous page">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4L6 8l4 4" />
            </svg>
            <span className="hidden sm:inline">Previous</span>
          </button>
          <button type="button" className={toolbarButton} onClick={nextPage} disabled={pageNumber >= numPages} aria-label="Next page">
            <span className="hidden sm:inline">Next</span>
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4l4 4-4 4" />
            </svg>
          </button>
        </div>

        <form
          className="flex items-center gap-1.5"
          onSubmit={(event) => {
            event.preventDefault();
            submitPageInput();
          }}
        >
          <label htmlFor="pdf-reader-page" className="sr-only">
            Page number (of {numPages || expectedPages || 1})
          </label>
          <input
            id="pdf-reader-page"
            type="number"
            min={1}
            max={Math.max(1, numPages)}
            value={pageInput}
            onChange={(event) => setPageInput(event.target.value)}
            onBlur={submitPageInput}
            className="h-11 w-16 rounded-full border border-line bg-page/70 px-3 text-center text-sm font-semibold text-ink"
            aria-describedby="pdf-reader-page-status"
          />
          <span id="pdf-reader-page-status" aria-hidden="true" className="text-sm font-semibold text-ink-muted">
            / {numPages || expectedPages || "?"}
          </span>
        </form>

        <div className="flex items-center gap-1.5">
          <button type="button" className={toolbarButton} onClick={zoomOut} aria-label="Zoom out">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10" />
            </svg>
          </button>
          <span className="min-w-14 text-center text-sm font-semibold text-ink-muted" aria-live="off">
            {mode === "fit" ? "Fit width" : `${zoomPct}%`}
          </span>
          <button type="button" className={toolbarButton} onClick={zoomIn} aria-label="Zoom in">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
          <button type="button" className={toolbarButton} onClick={fitWidth} aria-label="Fit to width" title="Fit to width (0)">
            <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 8h3M11 8h3M5 5L2 8l3 3M11 5l3 3-3 3" />
            </svg>
            <span className="hidden md:inline">Fit</span>
          </button>
        </div>

        <a
          href={fallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink-muted transition-colors hover:border-primary/40 hover:text-primary-strong"
          aria-label={`${fallbackLabel} on GitHub (opens in new tab)`}
        >
          {fallbackLabel}
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h7v7M13 3L7 9" />
            <path d="M11 9v4H3V5h4" />
          </svg>
        </a>
      </div>

      <p className="sr-only" aria-live="polite">
        {status === "ready" ? `Page ${pageNumber} of ${numPages}` : "Manuscript loading"}
      </p>

      <div
        ref={stageRef}
        tabIndex={0}
        role="application"
        aria-label={`${title} manuscript reader: arrow keys change pages, plus and minus zoom, zero fits to width`}
        onKeyDown={handleStageKeyDown}
        className="pdf-reader-stage scroll-slim overflow-x-auto border-line/60 bg-page/80 p-3 sm:p-4 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        {status === "loading" ? (
          <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-line/60 bg-page/70 px-6 py-16 text-center">
            <span aria-hidden="true" className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" />
            <p className="text-sm font-semibold text-ink">
              Loading the {numPages || expectedPages || "full"}-page manuscript from its public source
              {progressPct !== null ? ` (${progressPct}%)` : ""}...
            </p>
            <p className="max-w-md text-[0.8125rem] text-ink-muted">
              The reader streams the exact verified manuscript bytes; nothing is modified.
            </p>
          </div>
        ) : null}

        {status === "error" ? (
          <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl border border-line/60 bg-page/70 px-6 py-16 text-center">
            <p className="text-[0.9375rem] font-semibold text-ink">
              The manuscript could not be loaded from its public source.
            </p>
            {errorMessage ? (
              <p className="max-w-lg text-[0.8125rem] text-ink-muted">{errorMessage}</p>
            ) : null}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                className="metallic inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-[background-color,color,filter] hover:bg-primary-strong"
                onClick={() => {
                  setStatus("loading");
                  setErrorMessage(null);
                  setProgress(null);
                  setPageNumber(1);
                  setPageInput("1");
                  setNumPages(expectedPages ?? 0);
                  setReloadKey((key) => key + 1);
                }}
              >
                Try again
              </button>
              <a
                href={fallbackHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary-strong"
              >
                {fallbackLabel}
                <span className="sr-only"> on GitHub (opens in new tab)</span>
              </a>
            </div>
          </div>
        ) : null}

        {status === "ready" ? (
          <div className="relative mx-auto w-fit">
            <canvas
              ref={canvasRef}
              role="img"
              className="block rounded-lg shadow-card"
            />
            <div ref={textLayerRef} className="pdf-reader-text-layer" />
          </div>
        ) : null}
      </div>

      <p className="border-t border-line/60 px-4 py-3 text-center text-[0.75rem] text-ink-muted">
        Read-only presentation of the public review-candidate manuscript. Keyboard: arrow keys turn
        pages, plus/minus zoom, 0 fits to width.
      </p>
    </div>
  );
}
