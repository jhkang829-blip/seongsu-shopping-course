import type { Duration, StartPointCode, Style } from "./types";

export const styleOptions: { value: Style; label: string }[] = [
  { value: "designer", label: "디자이너" },
  { value: "vintage", label: "빈티지" },
  { value: "street", label: "스트리트" },
  { value: "select", label: "셀렉트숍" },
  { value: "lifestyle", label: "라이프스타일" },
];

export const startOptions: { value: StartPointCode; label: string }[] = [
  { value: "seongsu", label: "성수역" },
  { value: "seoul_forest", label: "서울숲역" },
];

export const durationOptions: { value: Duration; label: string }[] = [
  { value: 90, label: "90분" },
  { value: 180, label: "3시간" },
  { value: 300, label: "5시간" },
];

const startValues = new Set(startOptions.map((option) => option.value));
const durationValues = new Set(durationOptions.map((option) => option.value));
const styleValues = new Set(styleOptions.map((option) => option.value));

export function parseCourseParams(params: { start?: string; duration?: string; styles?: string }) {
  const start = params.start as StartPointCode;
  const duration = Number(params.duration) as Duration;
  const styles = (params.styles?.split(",").filter(Boolean) ?? []) as Style[];
  if (!startValues.has(start) || !durationValues.has(duration) || !styles.length || styles.some((style) => !styleValues.has(style))) {
    return null;
  }
  return { start, duration, styles: [...new Set(styles)].slice(0, 3) };
}
