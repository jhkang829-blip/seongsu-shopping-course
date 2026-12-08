"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { Store } from "@/lib/types";

declare global {
  interface Window {
    kakao?: {
      maps: {
        load: (callback: () => void) => void;
        Map: new (element: HTMLElement, options: object) => { setBounds: (bounds: unknown) => void };
        LatLng: new (lat: number, lng: number) => unknown;
        LatLngBounds: new () => { extend: (point: unknown) => void };
        Marker: new (options: object) => unknown;
        Polyline: new (options: object) => unknown;
      };
    };
  }
}

export function CourseMap({ stores, apiKey }: { stores: Store[]; apiKey?: string }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded || !mapRef.current || !window.kakao) return;
    window.kakao.maps.load(() => {
      if (!mapRef.current || !window.kakao) return;
      const { maps } = window.kakao;
      const points = stores.map((store) => new maps.LatLng(store.lat, store.lng));
      const map = new maps.Map(mapRef.current, { center: points[0], level: 5 });
      const bounds = new maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
      stores.forEach((store, index) => {
        new maps.Marker({ map, position: points[index], title: `${index + 1}. ${store.name}` });
      });
      new maps.Polyline({ map, path: points, strokeWeight: 4, strokeColor: "#ff5a35", strokeOpacity: 0.9, strokeStyle: "shortdash" });
      map.setBounds(bounds);
    });
  }, [loaded, stores]);

  return (
    <div className="mapShell">
      <div className="fallbackMap" aria-label="매장 위치를 직선으로 연결한 대체 지도">
        <div className="mapGrid" />
        <svg viewBox="0 0 400 260" role="img" aria-label="방문 순서 연결선">
          <polyline points={stores.map((_, index) => `${55 + index * (290 / Math.max(stores.length - 1, 1))},${70 + (index % 2) * 110}`).join(" ")} />
        </svg>
        {stores.map((store, index) => (
          <span key={store.id} className="mapPin" style={{ left: `${10 + index * (76 / Math.max(stores.length - 1, 1))}%`, top: `${20 + (index % 2) * 42}%` }}>{index + 1}</span>
        ))}
        {!apiKey && <p className="mapNotice">지도 키가 없어 안전한 직선 경로로 표시합니다.</p>}
      </div>
      {apiKey && (
        <>
          <Script
            src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(apiKey)}&autoload=false`}
            strategy="afterInteractive"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(false)}
          />
          <div ref={mapRef} className="kakaoMap" aria-label="카카오 지도" />
        </>
      )}
    </div>
  );
}
