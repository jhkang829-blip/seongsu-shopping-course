"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  createKakaoSdkUrl,
  getKakaoMapNotice,
  scheduleKakaoSdkTimeout,
  type KakaoSdkStatus,
} from "@/lib/kakao-map-client";
import type { Store } from "@/lib/types";

type KakaoLatLng = object;
type KakaoMap = {
  setBounds: (bounds: unknown) => void;
  panTo: (point: KakaoLatLng) => void;
};

declare global {
  interface Window {
    kakao?: {
      maps: {
        load: (callback: () => void) => void;
        Map: new (element: HTMLElement, options: object) => KakaoMap;
        LatLng: new (lat: number, lng: number) => KakaoLatLng;
        LatLngBounds: new () => { extend: (point: KakaoLatLng) => void };
        Marker: new (options: object) => object;
        InfoWindow: new (options: { content: HTMLElement; removable?: boolean }) => {
          open: (map: KakaoMap, marker: object) => void;
        };
        Polyline: new (options: object) => unknown;
        event: { addListener: (target: object, event: string, callback: () => void) => void };
      };
    };
  }
}

export function CourseMap({ stores, apiKey }: { stores: Store[]; apiKey?: string }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<KakaoMap | null>(null);
  const initializationStartedRef = useRef(false);
  const [sdkStatus, setSdkStatus] = useState<KakaoSdkStatus>("idle");
  const [selectedId, setSelectedId] = useState(stores[0]?.id ?? "");
  const selectedStore = stores.find((store) => store.id === selectedId) ?? stores[0];

  const handleSdkAvailable = useCallback(() => {
    if (typeof window.kakao?.maps?.load !== "function") {
      setSdkStatus("error");
      return;
    }
    setSdkStatus("loaded");
  }, []);

  useEffect(() => {
    if (!apiKey) return;
    return scheduleKakaoSdkTimeout(() => {
      setSdkStatus((current) => current === "ready" || current === "error" ? current : "error");
    });
  }, [apiKey]);

  useEffect(() => {
    if (
      sdkStatus !== "loaded"
      || !mapRef.current
      || !window.kakao
      || !stores.length
      || initializationStartedRef.current
    ) return;

    initializationStartedRef.current = true;
    try {
      window.kakao.maps.load(() => {
        try {
          if (!mapRef.current || !window.kakao) {
            setSdkStatus("error");
            return;
          }
          const { maps } = window.kakao;
          const points = stores.map((store) => new maps.LatLng(store.lat, store.lng));
          const map = new maps.Map(mapRef.current, { center: points[0], level: 5 });
          mapInstanceRef.current = map;
          const bounds = new maps.LatLngBounds();
          points.forEach((point) => bounds.extend(point));
          stores.forEach((store, index) => {
            const marker = new maps.Marker({ map, position: points[index], title: `${index + 1}. ${store.name}` });
            const content = document.createElement("div");
            content.className = "kakaoInfo";
            const name = document.createElement("strong");
            name.textContent = store.name;
            const address = document.createElement("span");
            address.textContent = store.address;
            const description = document.createElement("p");
            description.textContent = store.shortDescription;
            content.append(name, address, description);
            const infoWindow = new maps.InfoWindow({ content, removable: true });
            maps.event.addListener(marker, "click", () => {
              setSelectedId(store.id);
              infoWindow.open(map, marker);
            });
          });
          new maps.Polyline({ map, path: points, strokeWeight: 4, strokeColor: "#ff5a35", strokeOpacity: 0.9, strokeStyle: "shortdash" });
          map.setBounds(bounds);
          setSdkStatus("ready");
        } catch {
          setSdkStatus("error");
        }
      });
    } catch {
      queueMicrotask(() => setSdkStatus("error"));
    }
  }, [sdkStatus, stores]);

  function selectStore(store: Store) {
    setSelectedId(store.id);
    if (mapInstanceRef.current && window.kakao) {
      mapInstanceRef.current.panTo(new window.kakao.maps.LatLng(store.lat, store.lng));
    }
  }

  if (!stores.length) return null;

  const latitudes = stores.map((store) => store.lat);
  const longitudes = stores.map((store) => store.lng);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  const latRange = Math.max(maxLat - minLat, 0.002);
  const lngRange = Math.max(maxLng - minLng, 0.002);
  const mapNotice = getKakaoMapNotice(Boolean(apiKey), sdkStatus);

  return (
    <div className="courseMap">
      <div className="mapShell">
        <div className="fallbackMap" aria-label="성수동 매장 위치 지도">
          <div className="mapGrid" />
          <div className="fallbackDistrict">SEONGSU-DONG<br /><small>성수동</small></div>
          {stores.map((store, index) => {
            const left = 10 + ((store.lng - minLng) / lngRange) * 80;
            const top = 10 + ((maxLat - store.lat) / latRange) * 72;
            return (
              <button
                type="button"
                key={store.id}
                className={`mapPin ${selectedId === store.id ? "selected" : ""}`}
                style={{ left: `${left}%`, top: `${top}%` }}
                onClick={() => selectStore(store)}
                aria-label={`${store.name} 위치 보기`}
              >
                {index + 1}
              </button>
            );
          })}
          {mapNotice && <p className="mapNotice">{mapNotice}</p>}
        </div>
        {apiKey && (
          <>
            <Script
              src={createKakaoSdkUrl(apiKey)}
              strategy="afterInteractive"
              onLoad={handleSdkAvailable}
              onReady={handleSdkAvailable}
              onError={() => setSdkStatus("error")}
            />
            <div ref={mapRef} className={`kakaoMap ${sdkStatus === "ready" ? "ready" : ""}`} aria-label="카카오 지도" />
          </>
        )}
      </div>
      <div className="mapStoreCards" aria-label="지도에 표시된 매장">
        {stores.map((store, index) => (
          <button type="button" className={selectedId === store.id ? "selected" : ""} onClick={() => selectStore(store)} key={store.id}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{store.name}</strong>
            <small>{store.address}</small>
          </button>
        ))}
      </div>
      {selectedStore && (
        <article className="selectedStore" aria-live="polite">
          <span>SELECTED STORE</span>
          <div><h3>{selectedStore.name}</h3><p>{selectedStore.address}</p></div>
          <p>{selectedStore.shortDescription}</p>
        </article>
      )}
    </div>
  );
}
