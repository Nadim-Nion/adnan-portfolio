import { useRef, useState } from "react";

type ProjectImage = {
  src: string;
  alt: string;
};

type ProjectGalleryProps = {
  images: ProjectImage[];
};

const BASE_URL = import.meta.env.BASE_URL;

export const ProjectGallery = ({ images }: ProjectGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const selectedImage = images[selectedIndex];

  const openImage = (index: number) => {
    setSelectedIndex(index);
    dialogRef.current?.showModal();
  };

  const closeImage = () => {
    dialogRef.current?.close();
  };

  if (!images.length) return null;

  return (
    <div className="mt-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
        Project Gallery
      </p>

      {/* Image Thumbnails */}
      <div className="grid max-w-sm grid-cols-3 gap-2 sm:gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => openImage(index)}
            aria-label={`Enlarge ${image.alt}`}
            className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-lg border border-ink/10"
          >
            <img
              src={`${BASE_URL}${image.src}`}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="text-3xl font-light text-white">+</span>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-2 text-xs text-muted">Click any image to enlarge.</p>

      {/* Image Popup / Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Project image preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeImage();
          }
        }}
        className="m-auto w-[92vw] max-w-4xl overflow-hidden rounded-xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/85"
      >
        <div className="relative">
          {/* Close Button */}
          <button
            type="button"
            onClick={closeImage}
            aria-label="Close image preview"
            className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-2xl text-white transition-colors hover:bg-black"
          >
            &times;
          </button>

          {/* Enlarged Image */}
          <div className="flex items-center justify-center bg-black">
            <img
              src={`${BASE_URL}${selectedImage.src}`}
              alt={selectedImage.alt}
              className="max-h-[75vh] w-full object-contain"
            />
          </div>

          {/* Image Caption */}
          <div className="px-5 py-4 text-center">
            <p className="text-sm font-semibold text-ink">
              {selectedImage.alt}
            </p>

            <p className="mt-1 text-xs text-muted">
              {selectedIndex + 1} / {images.length}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
};
