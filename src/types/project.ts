export type ProjectStatus =
  | 'LIVE IN PRODUCTION'
  | 'Completed'
  | 'In Progress'
  | 'Concept'
  | 'Academic Project';

export type ProjectCategory =
  | 'Organization Website'
  | 'Business System'
  | 'Web Application'
  | 'E-Commerce Website';

export interface ProjectMediaItem {
  readonly id: string;
  readonly url: string;
  readonly alt: string;
  readonly caption?: string;
  readonly type?: 'image' | 'video';
}

export interface ProjectNarrativeSection {
  readonly label: string;
  readonly title: string;
  readonly copy: string;
}

export interface ProjectFlow {
  readonly role: string;
  readonly steps: readonly string[];
}

export interface ProjectNote {
  readonly title: string;
  readonly copy: string;
}

export interface ProjectExternalLink {
  readonly label: string;
  readonly url: string;
  readonly type?: 'live' | 'github' | 'other';
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: ProjectCategory;
  /** Full project type label, e.g. "Non-profit / Organization Website" */
  readonly projectType: string;
  readonly status: ProjectStatus;
  readonly shortDescription: string;
  /** Longer one-paragraph intro used at the top of the case study */
  readonly tagline: string;
  readonly overview: string;
  readonly role: string;
  readonly process: string;
  /** Short list shown first in the case study */
  readonly highlights: readonly string[];
  /** Full feature list */
  readonly features: readonly string[];
  readonly tech: readonly string[];
  readonly improvements: readonly string[];
  /** Extra narrative blocks (requirement, challenges, outcome ...) */
  readonly sections?: readonly ProjectNarrativeSection[];
  readonly flows?: readonly ProjectFlow[];
  readonly plans?: readonly ProjectNote[];
  readonly solutions?: readonly ProjectNote[];
  /** Short mark printed large on the generated cover, e.g. "HHMA" */
  readonly coverMark?: string;
  /** Optional real screenshots. When empty, a generated typographic cover is shown. */
  readonly coverImage?: { readonly src: string; readonly alt: string };
  readonly gallery: readonly ProjectMediaItem[];
  readonly externalLinks?: readonly ProjectExternalLink[];
  readonly featured: boolean;
  readonly order?: number;
}
