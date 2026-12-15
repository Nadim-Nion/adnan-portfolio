import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

type Props = { title: string; pdf: string };
type Mode = "pdf" | "poster";
const button =
  "inline-flex min-h-10 items-center justify-center rounded-lg border border-current/20 px-3 py-2 text-sm font-semibold text-pine hover:bg-pine hover:text-white disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2";

export default function EducationPdf({ title, pdf }: Props) {
  const [mode, setMode] = useState<Mode | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      <span className="mr-auto text-sm font-medium">Academic Document</span>
      <button
        className={button}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setMode("pdf")}
      >
        View PDF
      </button>
      <button
        className={button}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setMode("poster")}
      >
        View Poster
      </button>
      {mode && (
        <EducationReader
          key={pdf}
          title={title}
          pdf={pdf}
          poster={mode === "poster"}
          close={() => setMode(null)}
        />
      )}
    </div>
  );
}

export function EducationReader({
  title,
  pdf,
  poster,
  close,
}: Props & { poster: boolean; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState("1");
  const [failed, setFailed] = useState(false);
  const label = poster ? "Poster · Page 1" : "PDF reader";

  useEffect(() => {
    const modal = dialog.current!;
    const area = viewport.current!;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    modal.showModal();
    const observer = new ResizeObserver(() => {
      setWidth(Math.max(1, Math.min(area.clientWidth - 24, 1000)));
    });
    observer.observe(area);
    return () => {
      observer.disconnect();
      modal.close();
      root.style.overflow = previous;
    };
  }, []);

  function go(next: number) {
    if (!Number.isInteger(next) || next < 1 || next > total) return;
    setPage(next);
    setDraft(String(next));
    viewport.current?.scrollTo(0, 0);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={label + " — " + title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="fixed inset-0 m-auto h-[92dvh] w-[96vw] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 text-ink shadow-xl backdrop:bg-black/65"
    >
      <div className="flex h-full flex-col">
        <header className="flex flex-wrap items-center gap-2 border-b border-ink/10 p-3">
          <div className="min-w-0 flex-1 basis-40">
            <p className="text-xs font-semibold text-pine">{label}</p>
            <h3 className="truncate font-semibold" title={title}>
              {title}
            </h3>
          </div>
          <a className={button} href={pdf} download={title + ".pdf"}>
            Download PDF
          </a>
          <button type="button" className={button} onClick={close}>
            Close
          </button>
        </header>
        <div
          ref={viewport}
          className="min-h-0 flex-1 overflow-auto overscroll-contain bg-stone-100 py-3"
          tabIndex={0}
          aria-label="Document page"
          role="region"
        >
          {failed ? (
            <p role="alert" className="p-5 text-center">
              Unable to load the PDF. Check the document link or try Download
              PDF.
            </p>
          ) : (
            <Document
              file={pdf}
              className="mx-auto w-fit"
              loading="Loading PDF…"
              onSourceError={() => setFailed(true)}
              onLoadError={() => setFailed(true)}
              onLoadSuccess={({ numPages }) => setTotal(numPages)}
            >
              {width > 0 && (
                <Page
                  key={page}
                  width={width}
                  pageNumber={page}
                  renderAnnotationLayer={false}
                  loading="Loading page…"
                  error="Unable to display this page."
                />
              )}
            </Document>
          )}
        </div>
        {!poster && total > 0 && !failed && (
          <footer className="flex flex-wrap items-center justify-center gap-2 border-t border-ink/10 p-3 sm:gap-5">
            <button
              type="button"
              className={button}
              disabled={page === 1}
              onClick={() => go(page - 1)}
            >
              Previous
            </button>
            <form
              className="order-last flex w-full items-center justify-center gap-2 text-sm sm:order-none sm:w-auto"
              onSubmit={(e) => {
                e.preventDefault();
                go(Number(draft));
              }}
            >
              <label>
                Page{" "}
                <input
                  aria-label="Go to page"
                  className="w-20 rounded-md border border-ink/30 p-2 text-center text-base"
                  type="number"
                  min={1}
                  max={total}
                  required
                  value={draft}
                  onFocus={(e) => e.target.select()}
                  onChange={(e) => setDraft(e.target.value)}
                />
              </label>
              <span>of {total}</span>
              <button className={button} type="submit">
                Go
              </button>
            </form>
            <span className="sr-only" aria-live="polite">
              Page {page} of {total}
            </span>
            <button
              type="button"
              className={button}
              disabled={page === total}
              onClick={() => go(page + 1)}
            >
              Next
            </button>
          </footer>
        )}
      </div>
    </dialog>
  );
}


