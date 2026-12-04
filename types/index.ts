import { TableRow } from "@sanity/table";
import { PortableTextBlock } from "sanity";

export interface Table {
  rows?: TableRow[];
  title?: string;
}

export interface TableValueProps {
  table?: Table;
  caption?: string;
}

export interface QuizValueProps {
  _key: string;
  question: string;
  answer: string;
}

export type ProfileType = {
  _id: string;
  fullName?: string;
  headline?: string;
  profileImage?: {
    image?: string;
    lqip?: string;
    alt?: string;
  } | null;
  shortBio?: string;
  email?: string;
  socialLinks?: Array<{
    platform?: string;
    username?: string;
  }>;
  fullBio?: PortableTextBlock[];
  location?: string;
  resumeURL?: string;
  og?: string;
  usage?: PortableTextBlock[];
};

export type JobType = {
  _id: string;
  name: string;
  jobTitle: string;
  logo: string;
  url: string;
  description: string;
  startDate: string;
  endDate: string;
};

export type ProjectType = {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  projectUrl: string;
  repository: string;
  logo: string;
  coverImage: {
    image: string;
    alt: string | null;
    lqip: string;
  };
  description: PortableTextBlock[];
};

export type PostType = {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  description: string;
  canonicalLink?: string;
  date?: string;
  coverImage?: {
    image?: string;
    lqip?: string;
    alt?: string | null;
  } | null;
  tags?: string[];
  author?: {
    name: string;
    photo?: {
      image?: string;
      alt?: string;
    } | null;
    twitterUrl?: string;
  } | null;
  body?: PortableTextBlock[];
  featured: boolean;
  isPublished: boolean;
};

export type BlogPostPreview = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  description: string;
  mainImage: {
    image: string | null;
    lqip: string | null;
    alt: string | null;
  };
  tags?: string[];
  authorName?: string;
  readingTime: string;
  featured: boolean;
};

export type HeroeType = {
  _id: string;
  _createdAt: string;
  name: string;
  url: string;
  met: boolean;
};

export type PhotoType = {
  _id: string;
  title: string;
  location?: string;
  takenAt?: string;
  featured: boolean;
  category?: "Workshops" | "Academic & University" | "Projects & Demos" | "Certificates";
  description?: string;
  imageUrl: string;
  blurDataURL?: string;
  dimensions?: {
    width: number;
    height: number;
    aspectRatio: number;
  };
};
