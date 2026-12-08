"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { durationOptions, startOptions, styleOptions } from "@/lib/params";
import type { Duration, StartPointCode, Style } from "@/lib/types";

export function PreferenceForm() {
  const search = useSearchParams();
  const router = useRouter();
  const initialStart = startOptions.some((option) => option.value === search.get("start")) ? search.get("start") as StartPointCode : null;
  const rawDuration = Number(search.get("duration"));
  const initialDuration = durationOptions.some((option) => option.value === rawDuration) ? rawDuration as Duration : null;
  const initialStyles = (search.get("styles")?.split(",") ?? []).filter((value) =>
    styleOptions.some((option) => option.value === value),
  ) as Style[];
  const [start, setStart] = useState<StartPointCode | null>(initialStart);
  const [duration, setDuration] = useState<Duration | null>(initialDuration);
  const [styles, setStyles] = useState<Style[]>(initialStyles.slice(0, 3));
  const ready = Boolean(start && duration && styles.length);
  const count = useMemo(() => `${styles.length}/3`, [styles]);

  function toggleStyle(style: Style) {
    setStyles((current) => current.includes(style) ? current.filter((value) => value !== style) : current.length < 3 ? [...current, style] : current);
  }

  return (
    <form
      className="preferenceForm"
      onSubmit={(event) => {
        event.preventDefault();
        if (ready) router.push(`/courses?start=${start}&duration=${duration}&styles=${styles.join(",")}`);
      }}
    >
      <fieldset>
        <legend><span>01</span> 어디서 시작할까요?</legend>
        <div className="choiceGrid two">
          {startOptions.map((option) => (
            <button type="button" className={start === option.value ? "selected" : ""} onClick={() => setStart(option.value)} key={option.value}>
              <span className="choiceIcon">⌖</span>{option.label}<small>{option.value === "seongsu" ? "2호선" : "수인분당선"}</small>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend><span>02</span> 얼마나 걸을까요?</legend>
        <div className="choiceGrid three">
          {durationOptions.map((option) => (
            <button type="button" className={duration === option.value ? "selected" : ""} onClick={() => setDuration(option.value)} key={option.value}>
              {option.label}<small>{option.value === 90 ? "가볍게" : option.value === 180 ? "여유롭게" : "하루 종일"}</small>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend><span>03</span> 지금 끌리는 취향은? <small>최대 3개 · {count}</small></legend>
        <div className="styleGrid">
          {styleOptions.map((option) => (
            <button type="button" className={styles.includes(option.value) ? "selected" : ""} onClick={() => toggleStyle(option.value)} key={option.value}>
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
      <button className="submitButton" disabled={!ready}>내 코스 추천받기 <span>→</span></button>
    </form>
  );
}
