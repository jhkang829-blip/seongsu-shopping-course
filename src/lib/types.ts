export type StartPointCode = "seongsu" | "seoul_forest";
export type Duration = 90 | 180 | 300;
export type Style = "designer" | "vintage" | "street" | "select" | "lifestyle";

export interface Store {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: Style;
  styleTags: Style[];
  address: string;
  lat: number;
  lng: number;
  hours: string;
  officialUrl: string;
  dwellMinutes: number;
  sourceNote: string;
  imageRightsNote: string;
  verifiedAt: string;
  status: "verified";
  kakaoPlaceUrl: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  startPoint: StartPointCode;
  durationBucket: Duration;
  estimatedTotalMinutes: number;
  estimatedWalkMinutes: number;
  styleTags: Style[];
  editorScore: number;
  editorNote: string;
  verifiedAt: string;
  status: "published";
  stopIds: string[];
}

export interface Recommendation {
  course: Course;
  score: number;
  reason: string;
}
