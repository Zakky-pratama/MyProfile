export type Locale = "en" | "id";

export interface LocalizedValue<T> {
  en: T;
  id: T;
}

export interface Project {
  id: string;
  slug: string;
  thumbnail: string;
  techStack: string[];
  category: LocalizedValue<string>;
  title: LocalizedValue<string>;
  shortDescription: LocalizedValue<string>;
  problem: LocalizedValue<string>;
  solution: LocalizedValue<string>;
  highlights: LocalizedValue<string[]>;
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillItem {
  name: string;
  note?: LocalizedValue<string>;
}

export interface SkillCategory {
  id: "languages" | "frameworks" | "tools";
  title: LocalizedValue<string>;
  description: LocalizedValue<string>;
  items: SkillItem[];
}

export interface JourneyItem {
  id: string;
  period: string;
  type: LocalizedValue<string>;
  title: LocalizedValue<string>;
  organization: LocalizedValue<string>;
  description: LocalizedValue<string>;
  skills: string[];
  githubUrl?: string;
  documentationImage?: string;
  documentationCaption?: LocalizedValue<string>;
}
