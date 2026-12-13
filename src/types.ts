export type TProject = {
  type: "Academic" | "Industrial";
  title: string;
  place: string;
  scope: string;
  description: string;

  images?: {
    src: string;
    alt: string;
  }[];

  metrics: [string, string][];

  pdf?: string;
  poster?: string;
  pdfLabel?: string;
};
