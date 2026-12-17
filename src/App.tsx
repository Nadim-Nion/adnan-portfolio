import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import EducationPdf from "./components/EducationPdf";
import { ProjectGallery } from "./components/ProjectGallery";
// import ProjectPdfModal from "./components/ProjectPdfModal";
import { ProjectPdfModal } from "./components/ProjectPdfModal";
import {
  education,
  experience,
  gallery,
  languages,
  ongoingResearch,
  projects,
  pteScores,
  research,
  skills,
} from "./data";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const base = import.meta.env.BASE_URL;
const photo = (name: string) => `${base}images/${name}.webp`;
const cv = `${base}adnan-khan-cv.pdf`;
const email = "adnan.khan722@gmail.com";
const links = [
  ["About", "about"],
  ["Research", "research"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Gallery", "gallery"],
];

function Icon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14m-6-6 6 6-6 6" />
      </>
    ),
    external: (
      <>
        <path d="M13 5h6v6m0-6L9 15" />
        <path d="M19 13v6H5V5h6" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    shield: <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />,
    activity: <path d="M3 12h4l3-7 4 14 3-7h4" />,
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    recycle: (
      <>
        <path d="m8 6 3-4 3 4m-3-4v7M20 11l2 5-5 1m5-1-6-4M8 21H3l1-5m-1 5 5-6" />
      </>
    ),
    flask: (
      <>
        <path d="M9 3h6m-5 0v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    book: (
      <>
        <path d="M12 5v16M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z" />
      </>
    ),
    left: <path d="m15 6-6 6 6 6" />,
    right: <path d="m9 6 6 6-6 6" />,
    up: <path d="M12 19V5m-6 6 6-6 6 6" />,
    expand: <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />,
  };
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

function Heading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-9 max-w-3xl sm:mb-12">
      {/* Section Label */}
      <div className="eyebrow mb-3 flex items-center gap-3 !text-sm sm:!text-base">
        <span className="h-px w-7 bg-pine/40" />
        {label}
      </div>

      {/* Section Title */}
      <h2 className="section-title !text-2xl sm:!text-3xl lg:!text-4xl">
        {title}
      </h2>

      {/* Section Description */}
      {description && (
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-18% 0px -65% 0px" },
    );
    links.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="shell flex min-h-[72px] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3"
          aria-label="Adnan Khan home"
        >
          <span className="grid h-10 w-10 place-items-center rounded bg-ink font-display text-lg text-mint">
            AK
          </span>
          <span className="hidden xs:block text-sm font-bold tracking-tight">
            Adnan Khan
            <span className="block text-[10px] font-normal uppercase tracking-widest text-muted">
              Textile engineer
            </span>
          </span>
        </a>
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={`text-sm font-medium hover:text-pine ${active === id ? "text-pine underline underline-offset-8" : "text-muted"}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="btn hidden lg:inline-flex bg-ink text-white hover:bg-pine !min-h-10 !py-2"
        >
          Get in touch <Icon name="arrow" className="w-4 h-4" />
        </a>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-md border border-ink/15 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="shell grid gap-1 border-t border-ink/10 py-4 lg:hidden"
        >
          {[...links, ["Contact", "contact"]].map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="rounded px-3 py-3 font-medium hover:bg-mint"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function App() {
  // const [filter, setFilter] = useState("All");

  // ==========================================
  // Gallery Slider States (For Mobile View)
  // ==========================================

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const SLIDE_INTERVAL = 4000;
  const SWIPE_THRESHOLD = 50;

  // ==========================================
  // Project Filter State
  // ==========================================

  type ProjectFilter = "All" | "Academic" | "Industrial";

  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [showMore, setShowMore] = useState(false);

  // ==========================================
  // See More / See Less State
  // ==========================================

  const [showAllProjects, setShowAllProjects] = useState(false);

  const INITIAL_PROJECT_COUNT = 4;

  // ==========================================
  // PDF Viewer State
  // ==========================================

  const [pdfViewer, setPdfViewer] = useState<{
    file: string;
    title: string;
    mode: "pdf" | "poster";
  } | null>(null);

  // ==========================================
  // Project Filter Buttons
  // ==========================================

  const projectFilters: {
    label: string;
    value: ProjectFilter;
  }[] = [
    {
      label: "All",
      value: "All",
    },
    {
      label: "Academic Thesis/Projects",
      value: "Academic",
    },
    {
      label: "Industrial Projects",
      value: "Industrial",
    },
  ];

  // ==========================================
  // Filter Projects
  // ==========================================

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.type === filter,
  );

  // ==========================================
  // Visible Projects
  // ==========================================

  const visibleProjects =
    filter === "All" && !showAllProjects
      ? filteredProjects.slice(0, INITIAL_PROJECT_COUNT)
      : filteredProjects;

  // ==========================================
  // Open PDF Viewer
  // ==========================================

  const openPDF = (file: string, title: string, mode: "pdf" | "poster") => {
    setPdfViewer({
      file,
      title,
      mode,
    });
  };

  // ==========================================
  // Close PDF Viewer
  // ==========================================

  const closePDF = () => {
    setPdfViewer(null);
  };

  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const el = dialog.current;
    if (selected !== null && !el?.open) el?.showModal();
    if (selected === null && el?.open) el.close();
  }, [selected]);
  useEffect(() => {
    if (selected === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selected]);
  const close = () => {
    setSelected(null);
    lastTrigger.current?.focus();
  };
  const shift = (d: number) =>
    setSelected((i) =>
      i === null ? null : (i + d + gallery.length) % gallery.length,
    );

  // Gallery Slider States
  // Detect mobile screen
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767.98px)");

    const handleScreenChange = () => {
      setIsMobile(mediaQuery.matches);
    };

    handleScreenChange();

    mediaQuery.addEventListener("change", handleScreenChange);

    return () => {
      mediaQuery.removeEventListener("change", handleScreenChange);
    };
  }, []);

  // Automatic image slider
  useEffect(() => {
    if (!isMobile || isPaused || selected != null || gallery.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % gallery.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isMobile, isPaused, selected, currentSlide]);

  // Previous slide
  const handlePrevSlide = () => {
    setIsPaused(true);

    setCurrentSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  // Next slide
  const handleNextSlide = () => {
    setIsPaused(true);

    setCurrentSlide((prev) => (prev + 1) % gallery.length);
  };

  // Navigate to specific slide
  const handleGoToSlide = (index: number) => {
    setIsPaused(true);
    setCurrentSlide(index);
  };

  // Handle touch start
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  // Handle touch end
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const differenceX = touchStartX.current - e.changedTouches[0].clientX;
    const differenceY = touchStartY.current - e.changedTouches[0].clientY;

    if (
      Math.abs(differenceX) > SWIPE_THRESHOLD &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      if (differenceX > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        {/* Home Section */}
        <section id="home" className="hero-pattern bg-ink text-white">
          <div className="shell grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-20 xl:gap-24">
            <div>
              <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.17em] text-mint">
                <span className="h-2 w-2 rounded-full bg-mint" /> Engineering ·
                Industry · Research
              </div>
              <p className="mb-3 text-lg font-medium text-mint sm:text-xl">
                Hello, I’m Adnan Khan.
              </p>
              <h1 className="font-display text-[2.65rem] leading-[1.06] tracking-tight xs:text-5xl sm:text-6xl xl:text-[4.5rem]">
                Engineering textiles.
                <br />
                <span className="text-mint">Advancing performance.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Textile engineer specializing in fabric development, wet
                processing and textile performance — connecting industrial
                expertise with research in functional and sustainable textiles.
              </p>
              <div className="mt-7 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
                <a
                  href="#projects"
                  className="btn bg-mint text-ink hover:bg-white"
                >
                  Explore my work <Icon name="arrow" />
                </a>
                <a
                  href={cv}
                  download
                  className="btn border border-white/35 text-white hover:bg-white/10"
                >
                  <Icon name="download" /> Download CV
                </a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <Icon name="pin" className="h-4 w-4" /> Dhaka, Bangladesh
                </span>
                <a
                  href="https://www.linkedin.com/in/adnan-khan92"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://orcid.org/0009-0008-1783-8850"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  ORCID ↗
                </a>
              </div>
            </div>
            {/* Profile Image */}
            <div className="relative mx-auto w-full max-w-[390px] lg:mx-0 lg:justify-self-end">
              <div className="absolute -inset-3 rounded-2xl border border-mint/20" />
              <div className="relative overflow-hidden rounded-xl bg-[#a9a6ad]">
                <img
                  src={photo("portrait")}
                  alt="Professional portrait of Adnan Khan"
                  width="557"
                  height="836"
                  // fetchPriority="high"
                  className="aspect-[4/4.7] w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 to-transparent px-5 pb-5 pt-16">
                  <p className="font-display text-2xl">Adnan Khan</p>
                  <p className="mt-1 text-sm text-mint">
                    Textile Engineer · Technical Lead
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/15">
            <div className="shell grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-4 sm:py-8">
              {[
                ["8+", "Years of industry experience"],
                ["6", "Industry roles"],
                ["MSc", "Textile Trade & Technology"],
                ["5", "Selected technical projects"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="border-l border-white/20 pl-4 sm:pl-6"
                >
                  <p className="font-display text-3xl text-mint sm:text-4xl">
                    {value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="shell grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-16">
            <div className="relative">
              <img
                src={photo("hamid-rd-review")}
                alt="Textile samples being reviewed by colleagues"
                width="1029"
                height="860"
                loading="lazy"
                className="aspect-[5/4] w-full rounded-xl object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-md bg-white px-4 py-3 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-pine">
                  Industry to research
                </p>
                <p className="mt-1 text-sm font-medium">
                  Material design & processing
                </p>
              </div>
            </div>
            <div>
              <Heading
                label="About me"
                title="Where textile science meets real-world engineering."
              />
              <div className="space-y-4 leading-relaxed text-muted">
                <p>
                  I am a textile engineer with over eight years of experience in
                  fabric development, wet processing and solving
                  processing-related quality problems. I work with R&D,
                  laboratory and production teams to meet performance targets
                  through practical solutions in fabric composition and chemical
                  treatment.
                </p>
                <p>
                  My academic work has explored textile finishing, functional
                  fabric properties and textile recycling. I aim to investigate
                  how material design and processing influence textile
                  functionality, safety and performance over time.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="tag !bg-mint">Fabric development</span>
                <span className="tag !bg-mint">Wet processing</span>
                <span className="tag !bg-mint">Textile performance</span>
              </div>
              <p className="mt-6 border-l-2 border-pine/40 pl-4 text-sm text-muted">
                Member, Institution of Engineers, Bangladesh (IEB)
              </p>
            </div>
          </div>
        </section>

        {/* Research Section */}
        <section id="research" className="section bg-white">
          <div className="shell">
            <Heading
              label="Research interests"
              title="Exploring the next generation of textiles."
              description="Five research directions at the intersection of material functionality, processing, durability and sustainability."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {research.map((r, i) => (
                <article
                  key={r.title}
                  className="panel !bg-paper transition-colors hover:border-pine/50"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-md bg-mint text-pine">
                      <Icon name={r.icon} />
                    </span>
                    <span className="font-mono text-xs text-muted">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {r.text}
                  </p>
                </article>
              ))}
              <article className="rounded-xl bg-pine p-6 text-white sm:p-7">
                <Icon name="book" className="h-8 w-8 text-mint" />
                <h3 className="mt-5 font-display text-2xl">
                  Research collaboration
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Interested in protective textiles, functional materials and
                  textile performance research.
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mint hover:underline"
                >
                  Start a conversation <Icon name="arrow" />
                </a>
              </article>
            </div>
            {/* Ongoing Research Subsection */}
            <div className="mt-12">
              <div className="mb-6">
                <p className="eyebrow">Current research activities</p>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl">
                  Ongoing Research
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                  Current empirical research projects exploring advanced
                  composite materials and the adoption of smart protective
                  textiles.
                </p>
              </div>
              {/* Ongoing Research Cards */}
              <div className="grid gap-4 md:grid-cols-2">
                {ongoingResearch.map((item) => (
                  <article
                    key={item.id}
                    className="panel !bg-paper flex h-full flex-col
                   transition-colors hover:border-pine/50"
                  >
                    {/* Icon and Research Number */}
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className="grid h-11 w-11 place-items-center
                           rounded-md bg-mint text-pine"
                      >
                        <Icon name="book" />
                      </span>

                      <span className="font-mono text-xs text-muted">
                        {item.id}
                      </span>
                    </div>

                    {/* Research Type and Status */}
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full bg-mint px-3 py-1
                           text-xs font-semibold text-pine"
                      >
                        {item.type}
                      </span>

                      <span
                        className="rounded-full bg-[#f4e5b8]
                           px-3 py-1 text-xs font-semibold
                           text-[#654a10]"
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Research Title */}
                    <h4
                      className="text-base font-semibold
                       leading-relaxed sm:text-lg"
                    >
                      {item.title}
                    </h4>

                    {/* Author Information */}
                    <div className="mt-auto pt-6">
                      <div className="border-t border-ink/10 pt-4">
                        <p className="text-xs text-muted">Authorship</p>

                        <p className="mt-1 text-sm font-semibold text-pine">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* New Publication Record Subsection */}
            <div className="mt-10 rounded-xl border border-ink/10 bg-paper p-5 sm:p-8">
              {/* Publication Status */}
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">Book Chapter Manuscript · 2026</p>

                <span className="rounded-full bg-[#f4e5b8] px-3 py-1 text-xs font-semibold text-[#654a10]">
                  Under Review
                </span>
              </div>

              {/* Research Title */}
              <h3 className="mt-4 max-w-4xl font-display text-xl leading-tight sm:text-3xl">
                Silk Fibroin–Nanomaterial Hybrid Systems for Sustainable Smart
                Textile Sensors: From Traditional Sericulture to Wearable
                Electronics
              </h3>

              {/* Author Information */}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Ovi, F. I., Hasan, M. B.,{" "}
                <strong className="font-semibold text-ink">Khan, A.</strong>,
                Mahbub, M. M., &amp; Mazumdar, A. K. M. A. R. (2026).
              </p>

              {/* Book Information */}
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Submitted for consideration as Chapter 17 in M. Shahid (Ed.),{" "}
                <em>Sustainable Animal-Based Textile Fibers</em>, Springer
                Nature Singapore.
              </p>

              {/* Author Contribution */}
              <div className="mt-6 border-t border-ink/10 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h4 className="font-display text-xl text-ink sm:text-2xl">
                    My Research Contribution
                  </h4>

                  <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink">
                    Third Author
                  </span>
                </div>
                <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
                  As the third author, I contributed to Sections 5 and 7 of this
                  book chapter, focusing on the integration of silk
                  fibroin-based sensors into textile structures, wearable
                  applications, manufacturing scalability, and process quality
                  management.
                </p>
                {/* Show More / Show Less Button */}
                <button
                  type="button"
                  onClick={() => setShowMore((prev) => !prev)}
                  aria-expanded={showMore}
                  aria-controls="research-contributions"
                  className="mt-5 inline-flex items-center gap-2 rounded-full
    border border-ink/15 px-5 py-2.5 text-sm font-semibold
    text-ink transition-all duration-300 hover:bg-ink
    hover:text-white"
                >
                  {showMore ? "Show Less" : "Show More"}

                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${
                      showMore ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                {/* Expandable Content Starts */}
                <div id="research-contributions" hidden={!showMore}>
                  {/* Research Contribution Cards */}
                  <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
                    {/* Section 5 */}
                    <article className="rounded-xl border border-ink/10 bg-white/60 p-5 transition-all duration-300 hover:border-ink/20 hover:shadow-sm sm:p-6">
                      <p className="eyebrow">Section 5</p>

                      <h5 className="mt-3 font-display text-xl leading-tight text-ink sm:text-2xl">
                        Bringing Sensors into Textiles
                      </h5>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        Explores the practical integration of silk-based sensing
                        materials into textile structures and functional
                        wearable systems.
                      </p>

                      <div className="mt-6 space-y-5">
                        {/* Subsection 5.1 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            5.1 Conductive Silk Yarns
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Reviews the development of electrically conductive
                            silk yarns using conductive polymers such as
                            PEDOT:PSS and silver nanowires for electronic
                            textile applications.
                          </p>
                        </div>

                        {/* Subsection 5.2 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            5.2 Washing and Wear
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Examines the effects of repeated washing, dry
                            cleaning, mechanical wear, and aging on electrical
                            conductivity, durability, and long-term sensor
                            performance.
                          </p>
                        </div>

                        {/* Subsection 5.3 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            5.3 Garment-Level Demonstrations
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Reviews wearable textile prototypes, including smart
                            gloves, smart masks, heating fabrics, and motion
                            monitoring systems incorporating silk-based sensing
                            technologies.
                          </p>
                        </div>
                      </div>
                    </article>

                    {/* Section 7 */}
                    <article className="rounded-xl border border-ink/10 bg-white/60 p-5 transition-all duration-300 hover:border-ink/20 hover:shadow-sm sm:p-6">
                      <p className="eyebrow">Section 7</p>

                      <h5 className="mt-3 font-display text-xl leading-tight text-ink sm:text-2xl">
                        From Laboratory to Production Line
                      </h5>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        Examines the manufacturing challenges and potential
                        strategies for transitioning silk-based sensor
                        technologies from laboratory research to industrial
                        production.
                      </p>

                      <div className="mt-6 space-y-5">
                        {/* Subsection 7.1 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            7.1 Process Windows and Variability
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Examines critical processing parameters, including
                            degumming conditions, fibroin solution stability,
                            dye-bath acidity, and their influence on material
                            quality and manufacturing consistency.
                          </p>
                        </div>

                        {/* Subsection 7.2 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            7.2 Scalable Routes
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Evaluates the scalability of yarn dyeing, dip
                            coating, and continuous wet spinning while
                            identifying existing limitations in production
                            throughput and industrial implementation.
                          </p>
                        </div>

                        {/* Subsection 7.3 */}
                        <div className="border-l-2 border-ink/15 pl-4">
                          <h6 className="text-sm font-semibold text-ink sm:text-base">
                            7.3 A DMAIC Outline for a Silk Sensor Yarn Line
                          </h6>

                          <p className="mt-2 text-sm leading-relaxed text-muted">
                            Outlines a proposed Lean Six Sigma framework using
                            Define, Measure, Analyze, Improve, and Control
                            (DMAIC) to manage conductivity, resistance drift,
                            wash durability, and mechanical strength in sensor
                            yarn manufacturing.
                          </p>
                        </div>
                      </div>
                    </article>
                  </div>

                  {/* Research Keywords */}
                  <div className="mt-6">
                    <h5 className="mb-3 text-sm font-semibold text-ink">
                      Research Keywords
                    </h5>

                    <div className="flex flex-wrap gap-2">
                      {[
                        "Silk Fibroin",
                        "Smart Textiles",
                        "Wearable Electronics",
                        "Conductive Yarns",
                        "Nanomaterials",
                        "Textile Sensors",
                        "Industrial Scalability",
                        "Lean Six Sigma",
                        "DMAIC",
                        "Quality Control",
                      ].map((keyword) => (
                        <span
                          key={keyword}
                          className="rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-ink"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>{" "}
                {/* Expandable Content Ends */}
              </div>

              {/* Publication Disclaimer */}
              <div className="mt-6 border-t border-ink/10 pt-4">
                <p className="text-xs leading-relaxed text-muted">
                  <strong>Publication status:</strong> This book chapter
                  manuscript is currently under review and has not yet been
                  accepted or published. The proposed DMAIC framework remains
                  subject to industrial validation.
                </p>
              </div>
            </div>

            {/* Old Publication Record Subsection */}
            {/* <div className="mt-10 rounded-xl border border-ink/10 bg-paper p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">Publication record · 2026</p>
                <span className="rounded-full bg-[#f4e5b8] px-3 py-1 text-xs font-semibold text-[#654a10]">
                  Manuscript submitted
                </span>
              </div>
              <h3 className="mt-4 max-w-4xl font-display text-xl sm:text-3xl">
                Silk fibroin–nanomaterial hybrid systems for sustainable smart
                textile sensors: From traditional sericulture to wearable
                electronics.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Ovi, F. I., Hasan, M. B., <strong>Khan, A.</strong>, Mahbub, M.
                M., & Mazumdar, A. K. M. A. R. (2026). In M. Shahid (Ed.),{" "}
                <em>Sustainable Animal-Based Textile Fibers</em> (Chapter 17).
                Springer Nature Singapore.
              </p>
              <p className="mt-3 text-xs text-muted">
                Book chapter manuscript submitted for publication; acceptance
                and publication are not claimed.
              </p>
            </div> */}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="shell">
            <Heading
              label="Selected projects"
              title="Academic research and industrial projects."
              description="Master’s thesis, academic projects and industrial comparative studies exploring sustainable textiles, material innovation, recycling, denim washing, dyeing and pigment printing."
            />
            {/* Project Filter Buttons */}
            <div
              className="mb-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects"
            >
              {projectFilters.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => {
                    setFilter(f.value);
                    setShowAllProjects(false);
                  }}
                  aria-pressed={filter === f.value}
                  className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    filter === f.value
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 bg-white text-ink hover:border-pine hover:bg-mint"
                  }`}
                >
                  {f.label}

                  <span className="ml-1.5 opacity-70">
                    {f.value === "All"
                      ? projects.length
                      : projects.filter((p) => p.type === f.value).length}
                  </span>
                </button>
              ))}
            </div>

            {/*  Project Cards */}
            <div id="project-grid" className="grid gap-4 lg:grid-cols-2">
              {visibleProjects.map((p) => (
                <article
                  key={p.title}
                  className="panel flex flex-col transition-all duration-300 hover:shadow-md"
                >
                  {/* Project Type and Scope */}

                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="tag !bg-mint">{p.type}</span>

                    <span className="text-xs font-medium text-muted">
                      {p.scope}
                    </span>
                  </div>

                  {/* Project Title */}

                  <h3 className="font-display text-xl leading-tight sm:text-2xl">
                    {p.title}
                  </h3>

                  {/* Institution / Company */}

                  <p className="mt-2 text-sm font-semibold text-pine">
                    {p.place}
                  </p>

                  {/* Project Description */}

                  <p
                    className={`mt-4 text-sm leading-relaxed text-muted ${
                      p.images?.length ? "" : "flex-1"
                    }`}
                  >
                    {p.description}
                  </p>
                  {/*  Existing Project Image Gallery */}
                  {p.images && p.images.length > 0 && (
                    <ProjectGallery images={p.images} />
                  )}
                  {/* Existing Project Metrics */}
                  {p.metrics.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-ink/10 bg-ink/10 xs:grid-cols-2">
                      {p.metrics.map(([value, label]) => (
                        <div key={label} className="bg-paper p-4">
                          <p className="font-display text-xl font-medium text-pine sm:text-2xl">
                            {value}
                          </p>

                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {/* PDF and Poster Action Buttons */}
                  {p.pdf && (
                    <div className="mt-auto pt-6">
                      <div className="flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:flex-wrap">
                        {/* View PDF */}
                        <button
                          type="button"
                          onClick={() => {
                            if (p.pdf) {
                              openPDF(p.pdf, p.title, "pdf");
                            }
                          }}
                          className="inline-flex items-center justify-center gap-2
          rounded-lg bg-pine px-5 py-3 text-sm font-semibold
          text-white transition-all duration-300 hover:opacity-90"
                        >
                          View PDF
                        </button>

                        {/* View Poster — First Page */}
                        <button
                          type="button"
                          onClick={() => {
                            if (p.pdf) {
                              openPDF(p.pdf, p.title, "poster");
                            }
                          }}
                          className="inline-flex items-center justify-center gap-2
          rounded-lg border border-pine/20 px-5 py-3 text-sm
          font-semibold text-pine transition-all duration-300
          hover:bg-pine hover:text-white"
                        >
                          View Poster
                        </button>

                        {/* Download PDF */}
                        <a
                          href={p.pdf}
                          download
                          className="inline-flex items-center justify-center gap-2
          rounded-lg border border-ink/15 px-5 py-3 text-sm
          font-semibold text-ink transition-all duration-300
          hover:bg-ink hover:text-white"
                        >
                          Download PDF
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
            {/*  See More / See Less Button Only visible in the All tab */}
            {filter === "All" &&
              filteredProjects.length > INITIAL_PROJECT_COUNT && (
                <div className="mt-8 flex flex-col items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-expanded={showAllProjects}
                    aria-controls="project-grid"
                    onClick={() => {
                      setShowAllProjects((prev) => !prev);
                    }}
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-white px-7 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {showAllProjects ? "See Less" : "See More"}

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${
                        showAllProjects ? "rotate-180" : ""
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <p aria-live="polite" className="text-xs text-muted">
                    Showing {visibleProjects.length} of{" "}
                    {filteredProjects.length} projects
                  </p>
                </div>
              )}

            {/* Industrial Results Note */}

            {filter !== "Academic" && (
              <p className="mt-5 text-xs leading-relaxed text-muted">
                Industrial results are specific to the production orders,
                materials and operating conditions studied.
              </p>
            )}
          </div>

          {/* PDF and Poster Modal */}
          {pdfViewer && (
            <ProjectPdfModal
              key={`${pdfViewer.file}-${pdfViewer.mode}`}
              file={pdfViewer.file}
              title={pdfViewer.title}
              mode={pdfViewer.mode}
              onClose={closePDF}
            />
          )}
        </section>

        {/* Experience Section */}
        <section id="experience" className="section bg-white">
          <div className="shell">
            <Heading
              label="Professional experience"
              title="A career built on technical excellence."
              description="Progression from denim process development to technical and product development leadership in Bangladesh’s textile industry."
            />
            <div className="grid gap-10 lg:grid-cols-[1.45fr_.65fr]">
              <div className="relative ml-2 border-l border-pine/25 pl-6 sm:pl-9">
                {experience.map((e) => (
                  <article key={e.company} className="relative pb-9 last:pb-0">
                    <span
                      className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white ring-1 ring-pine/50 sm:-left-[43px] ${e.current ? "bg-pine" : "bg-mint"}`}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-pine">
                        {e.date}
                      </p>
                      {e.current && (
                        <span className="tag !bg-mint">Current</span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-bold sm:text-xl">
                      {e.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-pine">
                      {e.company}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                      {e.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <aside className="self-start rounded-xl bg-paper p-5 sm:p-6">
                <img
                  src={photo("hamid-rd-showroom")}
                  alt="Fabric development team examining samples in a showroom"
                  loading="lazy"
                  className="aspect-[5/4] w-full rounded-lg object-cover"
                />

                {/* Title */}
                <h3 className="mt-5 font-display text-2xl leading-tight">
                  Buyer exposure at R&D, Technical discussion
                </h3>

                {/* Subtitle */}
                <p className="mt-3 text-sm font-semibold leading-relaxed text-pine">
                  Bridging Product Innovation & Buyer Requirements
                </p>

                {/* Buyer List */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "KIABI",
                    "Levi’s",
                    "ZARA",
                    "Inditex",
                    "Next",
                    "Best Seller",
                    "Lidl",
                  ].map((buyer) => (
                    <span key={buyer} className="tag !bg-white">
                      {buyer}
                    </span>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section">
          <div className="shell">
            <Heading
              label="Education & expertise"
              title="Academic foundations. Technical depth."
            />
            {/* Education Cards */}
            <div className="grid gap-4 md:grid-cols-2">
              {education.map((e) => (
                <article key={e.degree} className="panel flex h-full flex-col">
                  {/* Academic Information */}
                  <div className="flex-1">
                    {/* Academic Duration */}
                    <p className="eyebrow">{e.date}</p>

                    {/* Degree */}
                    <h3 className="mt-4 font-display text-2xl">{e.degree}</h3>

                    {/* University */}
                    <p className="mt-3 font-semibold text-pine">
                      {e.university}
                    </p>

                    {/* Location */}
                    <p className="mt-1 text-sm text-muted">{e.location}</p>

                    {/* Divider */}
                    <div className="my-5 h-px bg-ink/10" />

                    {/* Academic Result */}
                    <p className="text-sm font-semibold">{e.grade}</p>

                    {/* Thesis / Project Title */}
                    <p className="mt-3 text-base font-semibold leading-relaxed text-muted">
                      {e.work}
                    </p>

                    {/* Supervisor */}
                    <p className="mt-3 text-sm text-muted">
                      Supervisor: {e.supervisor}
                    </p>

                    {/* Academic Award */}
                    {e.award && (
                      <p className="mt-3 text-sm font-semibold text-pine">
                        {e.award}
                      </p>
                    )}
                  </div>

                  {/* Academic Document Actions */}
                  {e.pdf && (
                    <div className="mt-6 border-t border-ink/10">
                      <EducationPdf title={e.degree} pdf={e.pdf} />
                    </div>
                  )}
                </article>
              ))}
            </div>
            <h3 className="mb-5 mt-12 font-display text-2xl sm:text-3xl">
              Technical & analytical skills
            </h3>
            <div className="grid gap-4 lg:grid-cols-3">
              {skills.map((s) => (
                <article key={s.title} className="panel">
                  <h4 className="mb-4 font-bold">{s.title}</h4>

                  {s.title === "Languages" ? (
                    <>
                      {/* Languages with Country Flags */}
                      <div className="space-y-4">
                        {languages.map((language) => (
                          <div
                            key={language.name}
                            className="flex items-center gap-3"
                          >
                            <img
                              src={`https://flagcdn.com/w80/${language.flag}.png`}
                              alt=""
                              loading="lazy"
                              className="h-6 w-9 shrink-0 rounded-sm border border-ink/10 object-cover"
                            />

                            <div>
                              <p className="text-sm font-semibold">
                                {language.name}
                              </p>

                              <p className="mt-0.5 text-xs text-muted">
                                {language.proficiency}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* PTE Score Breakdown */}
                      <div className="mt-5 border-t border-ink/10 pt-4">
                        {/* Pearson PTE Logo */}
                        <img
                          src={`${import.meta.env.BASE_URL}images/pte-logo.webp`}
                          alt="Pearson PTE Academic"
                          loading="lazy"
                          className="mb-3 h-10 w-36 object-cover object-center"
                        />

                        <p className="mb-3 text-xs font-semibold text-muted">
                          PTE Academic Score Breakdown
                        </p>

                        {/* Individual Scores */}
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                          {pteScores.map(({ label, score }) => (
                            <div
                              key={label}
                              className="rounded-lg border border-ink/10 bg-paper px-2 py-3 text-center"
                            >
                              <p className="font-display text-xl font-semibold text-pine">
                                {score}
                              </p>

                              <p className="mt-1 text-[11px] text-muted">
                                {label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Existing Skills Tags */
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((i) => (
                        <span key={i} className="tag">
                          {i}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        {/* <section id="gallery" className="section bg-white">
          <div className="shell">
            <Heading
              label="Photo gallery"
              title="Moments from the journey."
              description="A collection of photographs from professional engagements, collaborative work and experiences in Germany."
            />
            <div className="grid gap-4 xs:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g, i) => (
                <button
                  key={g.file}
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setSelected(i);
                  }}
                  className="group relative overflow-hidden rounded-xl bg-ink text-left"
                  aria-label={`View photograph: ${g.title}`}
                >
                  <img
                    src={photo(g.file)}
                    alt={g.title}
                    loading="lazy"
                    style={{ objectPosition: g.position }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-12 text-white">
                    <p className="font-semibold">{g.title}</p>
                    <p className="mt-1 text-xs text-white/80">{g.caption}</p>
                  </div>
                  <span className="absolute right-3 top-3 rounded-md bg-black/40 p-2 text-white">
                    <Icon name="expand" className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section> */}
        {/* Gallery Section */}
        <section id="gallery" className="section bg-white">
          <div className="shell">
            <Heading
              label="Photo gallery"
              title="Moments from the journey."
              description="A collection of photographs from professional engagements, collaborative work and experiences in Germany."
            />

            {/* Mobile Gallery Slider — XS & SM */}
            {gallery.length > 0 && (
              <div
                className="md:hidden"
                role="region"
                aria-roledescription="carousel"
                aria-label="Photo gallery"
              >
                {/* Slider Container */}
                <div
                  className="relative overflow-hidden rounded-xl bg-ink touch-pan-y"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={() => {
                    touchStartX.current = null;
                    touchStartY.current = null;
                  }}
                >
                  {/* Animated Slide Track */}
                  <div
                    className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
                    style={{
                      transform: `translate3d(-${currentSlide * 100}%, 0, 0)`,
                    }}
                  >
                    {gallery.map((g, i) => (
                      <div
                        key={g.file}
                        className="w-full shrink-0"
                        aria-hidden={currentSlide !== i}
                      >
                        {/* Gallery Image */}
                        <button
                          type="button"
                          tabIndex={currentSlide === i ? 0 : -1}
                          onClick={(e) => {
                            lastTrigger.current = e.currentTarget;
                            setSelected(i);
                          }}
                          className="group relative block w-full overflow-hidden text-left"
                          aria-label={`View photograph: ${g.title}`}
                        >
                          <img
                            src={photo(g.file)}
                            alt={g.title}
                            loading={i === 0 ? "eager" : "lazy"}
                            draggable={false}
                            style={{ objectPosition: g.position }}
                            className="aspect-[4/3] w-full select-none object-cover"
                          />

                          {/* Image Title & Caption */}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-5 pt-16 text-white">
                            <p className="font-semibold">{g.title}</p>

                            <p className="mt-1 text-xs leading-relaxed text-white/80">
                              {g.caption}
                            </p>
                          </div>

                          {/* Expand Image Icon */}
                          <span className="absolute right-3 top-3 rounded-lg bg-black/40 p-2 text-white backdrop-blur-sm">
                            <Icon name="expand" className="h-4 w-4" />
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Image Counter */}
                  <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-black/40 px-3 py-1.5 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
                    {String(currentSlide + 1).padStart(2, "0")}
                    <span className="mx-1 text-white/60">/</span>
                    {String(gallery.length).padStart(2, "0")}
                  </div>

                  {/* Navigation Arrows */}
                  {gallery.length > 1 && (
                    <>
                      {/* Previous Button */}
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        aria-label="Previous photograph"
                        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-sm transition-all duration-300 hover:bg-black/60 active:scale-90"
                      >
                        <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                      </button>

                      {/* Next Button */}
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        aria-label="Next photograph"
                        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-sm transition-all duration-300 hover:bg-black/60 active:scale-90"
                      >
                        <ChevronRight className="h-5 w-5" strokeWidth={2} />
                      </button>
                    </>
                  )}
                </div>

                {/* Slider Controls */}
                {gallery.length > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    {/* Pagination Dots */}
                    <div
                      className="flex flex-wrap items-center justify-center"
                      aria-label="Gallery pagination"
                    >
                      {gallery.map((g, i) => (
                        <button
                          key={g.file}
                          type="button"
                          onClick={() => handleGoToSlide(i)}
                          aria-label={`Go to photograph ${i + 1}`}
                          aria-current={currentSlide === i ? "true" : undefined}
                          className="flex h-7 min-w-6 items-center justify-center px-1"
                        >
                          <span
                            className={`block h-2 rounded-full transition-all duration-300 ease-in-out ${
                              currentSlide === i
                                ? "w-7 bg-ink"
                                : "w-2 bg-ink/20 hover:bg-ink/50"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    {/* Autoplay Control */}
                    <button
                      type="button"
                      onClick={() => setIsPaused((prev) => !prev)}
                      aria-label={
                        isPaused ? "Play slideshow" : "Pause slideshow"
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:bg-ink hover:text-white"
                    >
                      {isPaused ? (
                        <Play className="h-4 w-4" />
                      ) : (
                        <Pause className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Tablet & Desktop Gallery Grid — MD, LG, XL */}
            <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g, i) => (
                <button
                  key={g.file}
                  type="button"
                  onClick={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setSelected(i);
                  }}
                  className="group relative overflow-hidden rounded-xl bg-ink text-left"
                  aria-label={`View photograph: ${g.title}`}
                >
                  <img
                    src={photo(g.file)}
                    alt={g.title}
                    loading="lazy"
                    style={{ objectPosition: g.position }}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Image Title & Caption */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-4 pt-12 text-white">
                    <p className="font-semibold">{g.title}</p>

                    <p className="mt-1 text-xs text-white/80">{g.caption}</p>
                  </div>

                  {/* Expand Image Icon */}
                  <span className="absolute right-3 top-3 rounded-md bg-black/40 p-2 text-white">
                    <Icon name="expand" className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="hero-pattern section bg-ink text-white"
        >
          <div className="shell grid gap-9 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-mint">
                Contact
              </p>
              <h2 className="section-title text-white">
                Let’s connect and
                <br className="hidden sm:block" /> develop something meaningful.
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-white/75">
                For textile engineering, technical collaboration, product
                development or research discussions, feel free to reach out.
              </p>
              <a
                href={`mailto:${email}`}
                className="btn mt-7 bg-mint text-ink hover:bg-white"
              >
                <Icon name="mail" /> Send an email <Icon name="arrow" />
              </a>
            </div>
            <div className="divide-y divide-white/15 rounded-xl border border-white/20 bg-white/5 px-5 sm:px-7">
              {[
                ["Email", email, `mailto:${email}`],
                [
                  "LinkedIn",
                  "linkedin.com/in/adnan-khan92",
                  "https://www.linkedin.com/in/adnan-khan92",
                ],
                [
                  "ORCID",
                  "0009-0008-1783-8850",
                  "https://orcid.org/0009-0008-1783-8850",
                ],
              ].map(([label, value, url]) => (
                <a
                  key={label}
                  href={url}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  className="flex items-center justify-between gap-3 py-5 hover:text-mint"
                >
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-mint">
                      {label}
                    </p>
                    <p className="mt-2 break-words text-sm sm:text-base">
                      {value}
                    </p>
                  </div>
                  <Icon name="external" />
                </a>
              ))}
              <div className="py-5">
                <p className="text-xs uppercase tracking-widest text-mint">
                  Location
                </p>
                <p className="mt-2 text-sm sm:text-base">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-ink text-white/65">
        <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-xs">
          <p>© {new Date().getFullYear()} Adnan Khan. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 hover:text-mint"
          >
            Back to top <Icon name="up" className="h-4 w-4" />
          </a>
        </div>
      </footer>
      {/* Photo viewer dialog */}
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          setSelected(null);
          lastTrigger.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="m-auto max-h-[94dvh] w-[94vw] max-w-4xl overflow-auto rounded-xl bg-ink p-3 text-white backdrop:bg-black/80 sm:p-5"
      >
        {selected !== null && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm text-mint">
                {selected + 1} / {gallery.length}
              </p>
              <button
                type="button"
                autoFocus
                onClick={close}
                className="rounded p-2 hover:bg-white/10"
                aria-label="Close photograph"
              >
                <Icon name="close" />
              </button>
            </div>
            <img
              src={photo(gallery[selected].file)}
              alt={gallery[selected].title}
              className="max-h-[68dvh] w-full rounded-lg object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => shift(-1)}
                className="rounded p-3 hover:bg-white/10"
                aria-label="Previous photograph"
              >
                <Icon name="left" />
              </button>
              <div className="text-center">
                <p className="font-semibold">{gallery[selected].title}</p>
                <p className="text-xs text-white/70">
                  {gallery[selected].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => shift(1)}
                className="rounded p-3 hover:bg-white/10"
                aria-label="Next photograph"
              >
                <Icon name="right" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
export default App;
