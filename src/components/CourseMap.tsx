"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Store } from "@/lib/types";

const OSM_TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

function popupElement(store: Store) {
  const content = document.createElement("div");
  content.className = "osmPopup";
  const name = document.createElement("strong");
  name.textContent = store.name;
  const address = document.createElement("span");
  address.textContent = store.address;
  const description = document.createElement("p");
  description.textContent = store.shortDescription;
  content.append(name, address, description);
  return content;
}

export function CourseMap({ stores }: { stores: Store[] }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const [selectedId, setSelectedId] = useState(stores[0]?.id ?? "");
  const selectedStore = stores.find((store) => store.id === selectedId) ?? stores[0];
  const storeKey = stores.map((store) => `${store.id}:${store.lat}:${store.lng}`).join("|");

  useEffect(() => {
    const element = mapRef.current;
    if (!element || !stores.length) return;
    let disposed = false;
    let map: LeafletMap | undefined;
    const markers = new Map<string, Marker>();

    void import("leaflet").then((leaflet) => {
      if (disposed || mapRef.current !== element) return;
      const L = leaflet.default;
      map = L.map(element, { scrollWheelZoom: false });
      L.tileLayer(OSM_TILES, { attribution: OSM_ATTRIBUTION, maxZoom: 19 }).addTo(map);
      const points = stores.map((store) => L.latLng(store.lat, store.lng));
      stores.forEach((store, index) => {
        const icon = L.divIcon({
          className: "osmMarkerWrap",
          html: `<span class="osmMarker">${index + 1}</span>`,
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        });
        const marker = L.marker(points[index], { icon, title: `${index + 1}. ${store.name}`, keyboard: true })
          .addTo(map!)
          .bindPopup(popupElement(store));
        marker.on("click", () => setSelectedId(store.id));
        markers.set(store.id, marker);
      });
      L.polyline(points, { color: "#ff5a35", weight: 4, opacity: 0.9, dashArray: "6 8" }).addTo(map);
      map.fitBounds(L.latLngBounds(points), { padding: [28, 28] });
      mapInstanceRef.current = map;
      markersRef.current = markers;
    });

    return () => {
      disposed = true;
      markers.clear();
      map?.remove();
      mapInstanceRef.current = null;
    };
  }, [storeKey, stores]);

  function selectStore(store: Store) {
    setSelectedId(store.id);
    markersRef.current.get(store.id)?.openPopup();
    mapInstanceRef.current?.panTo([store.lat, store.lng]);
  }

  if (!stores.length) return null;

  return (
    <div className="courseMap">
      <div className="mapShell">
        <div ref={mapRef} className="osmMap" role="application" aria-label="성수동 매장 위치 지도" />
      </div>
      <p className="mapPolicy">지도 타일은 OpenStreetMap입니다. 매장 위치는 자체 큐레이션 좌표입니다.</p>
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
