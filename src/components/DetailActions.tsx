"use client";

import { useState } from "react";

export function DetailActions({ kakaoUrl }: { kakaoUrl: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="detailActions">
      <a href={kakaoUrl} target="_blank" rel="noreferrer" className="primaryLink">카카오맵에서 길찾기 ↗</a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        }}
      >
        {copied ? "링크를 복사했어요" : "링크 복사"}
      </button>
    </div>
  );
}
