import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = worker;

type Props = {
  file: string;
  title: string;
  mode: "pdf" | "poster";
  onClose: () => void;
};
const control =
  "inline-flex min-h-10 items-center justify-center rounded-lg border border-pine/25 px-3 text-sm font-semibold text-pine hover:bg-pine hover:text-white disabled:opacity-40 disabled:cursor-not-allowed";

export function ProjectPdfModal({ file, title, mode, onClose }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState("1");
  const [failed, setFailed] = useState(false);
  const poster = mode === "poster";
  const name = title.replace(/[\\/:*?"<>|]/g, "-").slice(0, 100);

  useEffect(() => {
    const dialog = modal.current!;
    const area = viewport.current!;
    const root = document.documentElement;
    const previous = root.style.overflow;

    root.style.overflow = "hidden";
    dialog.showModal();

    const updateWidth = () => {
      const availableWidth = area.clientWidth - 24;

      if (availableWidth > 0) {
        setWidth(Math.min(availableWidth, 1100));
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);

    observer.observe(area);

    return () => {
      observer.disconnect();
      dialog.close();
      root.style.overflow = previous;
    };
  }, []);

  function jump(n: number) {
    if (!Number.isInteger(n) || n < 1 || n > total) return;
    setPage(n);
    setDraft(String(n));
    viewport.current?.scrollTo(0, 0);
  }

  return (
    <dialog
      ref={modal}
      data-reader="project-pdf-v2"
      aria-label={title + " " + mode}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
    fixed inset-0 m-auto
    h-[100dvh] max-h-[100dvh]
    w-full max-w-full
    overflow-hidden
    border-0 bg-white p-0
    text-ink shadow-xl
    backdrop:bg-black/60
    sm:h-[94dvh]
    sm:w-[96vw]
    sm:max-w-6xl
    sm:rounded-2xl
  "
    >
      <div
        className="
    grid h-full w-full min-w-0
    grid-cols-[minmax(0,1fr)]
    grid-rows-[auto_minmax(0,1fr)_auto]
    overflow-hidden
  "
      >
        {/* Responsive Modal Header */}
        <header
          className="
    flex min-w-0 items-center
    justify-between gap-2
    border-b border-ink/10
    p-3 sm:p-5
  "
        >
          {/* Document Title */}
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-pine sm:text-xs">
              {poster ? "Poster · Page 1" : "Project PDF"}
            </p>

            <h2
              className="
        truncate text-sm font-semibold
        sm:text-base md:text-lg
      "
              title={title}
            >
              {title}
            </h2>
          </div>

          {/* Download and Close */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={file}
              download={name + ".pdf"}
              className="
        inline-flex min-h-10 items-center
        justify-center rounded-lg
        bg-pine px-3 py-2
        text-xs font-semibold text-white
        transition hover:opacity-90
        sm:px-4 sm:text-sm
      "
            >
              Download PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="
        inline-flex h-10 w-10
        items-center justify-center
        rounded-full border border-ink/15
        text-xl text-ink transition
        hover:bg-ink hover:text-white
      "
            >
              ✕
            </button>
          </div>
        </header>

        {/* Responsive PDF Document */}
        <div
          ref={viewport}
          tabIndex={0}
          role="region"
          aria-label="Document page"
          className="
    min-h-0 min-w-0 w-full
    overflow-x-hidden overflow-y-auto
    overscroll-contain
    bg-stone-100 p-3
  "
        >
          {failed ? (
            <p role="alert" className="p-5 text-center">
              Unable to load the PDF. Please try again.
            </p>
          ) : (
            <Document
              file={file}
              className="
        mx-auto flex w-full min-w-0
        max-w-full flex-col items-center
      "
              loading={
                <p className="py-10 text-center text-sm text-muted">
                  Loading PDF...
                </p>
              }
              onLoadError={() => setFailed(true)}
              onSourceError={() => setFailed(true)}
              onLoadSuccess={({ numPages }) => {
                setTotal(numPages);
              }}
            >
              {width > 0 && (
                <Page
                  key={page}
                  pageNumber={poster ? 1 : page}
                  width={width}
                  renderAnnotationLayer={false}
                  renderTextLayer={true}
                  className="
            mx-auto max-w-full
            overflow-hidden shadow-sm
            [&_canvas]:!h-auto
            [&_canvas]:!max-w-full
          "
                  loading={
                    <p className="py-10 text-center text-sm">Loading page...</p>
                  }
                  error="Unable to display this page."
                />
              )}
            </Document>
          )}
        </div>
        <div
          role="group"
          aria-label="Page navigation"
          className={
            poster
              ? "hidden"
              : "flex flex-wrap items-center justify-center gap-2 border-t border-ink/10 bg-white p-2 sm:gap-4"
          }
        >
          {!poster && (
            <>
              <button
                type="button"
                className={control}
                disabled={failed || !total || page === 1}
                onClick={() => jump(page - 1)}
              >
                Previous
              </button>
              <form
                className="order-last flex w-full items-center justify-center gap-2 text-sm sm:order-none sm:w-auto"
                onSubmit={(event) => {
                  event.preventDefault();
                  jump(Number(draft));
                }}
              >
                <label>
                  Page{" "}
                  <input
                    className="w-16 rounded-lg border border-ink/25 p-2 text-center text-base"
                    aria-label="Go to page"
                    disabled={!total || failed}
                    type="number"
                    inputMode="numeric"
                    required
                    min={1}
                    max={total}
                    step={1}
                    value={draft}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                </label>
                <span>of {total || "…"}</span>
                <button
                  disabled={!total || failed}
                  className={control}
                  type="submit"
                >
                  Go
                </button>
              </form>
              <span className="sr-only" aria-live="polite">
                Page {page} of {total}
              </span>
              <button
                type="button"
                className={control}
                disabled={failed || page >= total}
                onClick={() => jump(page + 1)}
              >
                Next
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

// export default PDFViewer;
