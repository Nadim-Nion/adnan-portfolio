type TEducationPdfProps = {
  title: string;
  pdf: string;
}

const EducationPdf
 = ({ title, pdf }: TEducationPdfProps) => {
  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <div className="flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-pine"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h8" />
        </svg>

        <span className="text-sm font-medium">Academic Document</span>
      </div>

      <a
        href={pdf}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${title} academic document`}
        className="inline-flex items-center gap-2 rounded-lg border border-pine/20 px-3 py-2 text-sm font-semibold text-pine transition-colors hover:bg-pine hover:text-white"
      >
        View PDF
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
      </a>
    </div>
  );
};

export default EducationPdf
;