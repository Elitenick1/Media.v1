export type Project = {
  title: string;
  discipline: string;
  year?: string;
  coverLabel?: string;
  /** Optional external link (Vimeo, YouTube, Google Drive showcase, etc.) */
  href?: string;
};

// Phase 1: placeholders. Replace with real work as you get publishing permission.
export const projects: Project[] = [
  {
    title: "Recruiting weekend sprint",
    discipline: "Short-form + photo",
    year: "2026",
    coverLabel: "Vertical edits",
  },
  {
    title: "Rivalry game-day package",
    discipline: "On-site capture",
    year: "2026",
    coverLabel: "Live social",
  },
  {
    title: "Season launch campaign",
    discipline: "Campaign creative",
    year: "2026",
    coverLabel: "Brand story",
  },
  {
    title: "Sponsor activation toolkit",
    discipline: "Partner content",
    year: "2026",
    coverLabel: "Approval-friendly",
  },
  {
    title: "Athlete feature series",
    discipline: "Narrative profiles",
    year: "2026",
    coverLabel: "Talent-first",
  },
  {
    title: "Postseason momentum run",
    discipline: "High-volume edits",
    year: "2026",
    coverLabel: "Fast turnaround",
  },
];

