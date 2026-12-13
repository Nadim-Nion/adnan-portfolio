import { useEffect, useRef, useState } from "react";

import { Document, Page, pdfjs } from "react-pdf";

import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

type PDFViewerProps = {
  file: string;
  title: string;
  mode: "pdf" | "poster";
  onClose: () => void;
};

export default function PDFViewer({
  file,
  title,
  mode,
  onClose,
}: PDFViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const [numPages, setNumPages] = useState(0);

  const [pageNumber, setPageNumber] = useState(1);

  const [zoom, setZoom] = useState(1);

  const [containerWidth, setContainerWidth] = useState(0);

  // ==========================================
  // Open modal and prevent background scrolling
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    const container = containerRef.current;

    if (!dialog || !container) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    const observer = new ResizeObserver(() => {
      setContainerWidth(container.clientWidth);
    });

    observer.observe(container);

    return () => {
      observer.disconnect();

      dialog.close();

      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Scroll to top when changing pages

  useEffect(() => {
    containerRef.current?.scrollTo({
      top: 0,
      left: 0,
    });
  }, [pageNumber]);

  // ==========================================
  // Page navigation
  // ==========================================

  const previousPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const nextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages));
  };

  // ==========================================
  // Zoom controls
  // ==========================================

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 2.5));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={onClose}
      className="m-auto h-[92dvh] w-[96vw] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        {/* =====================================
            Modal Header
        ===================================== */}

        <div className="flex items-center justify-between gap-4 border-b border-ink/10 bg-white px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-pine">
              {mode === "poster" ? "Poster Preview" : "Document Viewer"}
            </p>

            <h3 className="truncate font-display text-base font-semibold sm:text-xl">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close document viewer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-2xl transition-colors hover:bg-mint"
          >
            ×
          </button>
        </div>

        {/* =====================================
            PDF Toolbar
        ===================================== */}

        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-ink/10 bg-paper px-3 py-3 sm:gap-6">
          {/* Page Navigation */}

          {mode === "pdf" && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={previousPage}
                disabled={pageNumber <= 1}
                className="rounded-lg border border-ink/15 bg-white px-3 py-2 text-xs font-semibold transition-colors hover:bg-mint disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
              >
                ← Previous
              </button>

              <span
                aria-live="polite"
                className="whitespace-nowrap text-xs font-medium sm:text-sm"
              >
                {pageNumber} / {numPages || "..."}
              </span>

              <button
                type="button"
                onClick={nextPage}
                disabled={pageNumber >= numPages}
                className="rounded-lg border border-ink/15 bg-white px-3 py-2 text-xs font-semibold transition-colors hover:bg-mint disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
              >
                Next →
              </button>
            </div>
          )}

          {/* Poster Label */}

          {mode === "poster" && (
            <span className="rounded-full bg-mint px-4 py-2 text-xs font-semibold text-pine">
              Poster · Page 1
            </span>
          )}

          {/* Zoom Controls */}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= 0.5}
              aria-label="Zoom out"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink/15 bg-white text-lg font-semibold hover:bg-mint disabled:opacity-40"
            >
              −
            </button>

            <button
              type="button"
              onClick={resetZoom}
              title="Reset zoom"
              className="min-w-16 rounded-lg bg-white px-2 py-2 text-sm font-semibold hover:bg-mint"
            >
              {Math.round(zoom * 100)}%
            </button>

            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= 2.5}
              aria-label="Zoom in"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink/15 bg-white text-lg font-semibold hover:bg-mint disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        {/* =====================================
            PDF Display Area
        ===================================== */}

        <div
          ref={containerRef}
          className="min-h-0 flex-1 overflow-auto overscroll-contain bg-slate-200"
        >
          <Document
            file={file}
            onLoadSuccess={({ numPages }) => {
              setNumPages(numPages);
            }}
            loading={
              <div
                role="status"
                className="flex min-h-72 items-center justify-center p-6 text-sm text-muted"
              >
                Loading document...
              </div>
            }
            error={
              <div className="flex min-h-72 items-center justify-center p-6 text-center text-sm text-red-600">
                Unable to load the document. Please try again.
              </div>
            }
            className="mx-auto w-fit"
          >
            {containerWidth > 0 && (
              <Page
                pageNumber={mode === "poster" ? 1 : pageNumber}
                width={Math.floor(containerWidth * zoom)}
                devicePixelRatio={Math.min(window.devicePixelRatio, 2)}
                renderTextLayer={true}
                renderAnnotationLayer={false}
                className="shadow-lg"
                loading={
                  <div className="flex min-h-72 items-center justify-center text-sm text-muted">
                    Loading page...
                  </div>
                }
              />
            )}
          </Document>
        </div>

        {/* =====================================
            Modal Footer
        ===================================== */}

        <div className="flex items-center justify-between gap-3 border-t border-ink/10 bg-white px-4 py-3 sm:px-6">
          <p className="text-xs text-muted">
            {mode === "poster" ? "First-page preview" : `${numPages} pages`}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-pine"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
