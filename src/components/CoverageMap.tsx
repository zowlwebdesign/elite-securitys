import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export interface CoverageCity {
  name: string;
  coords: [number, number];
  radiusMeters: number;
  isHub?: boolean;
}

export const COVERAGE_CITIES: CoverageCity[] = [
  { name: "Bogotá", coords: [4.711, -74.0721], radiusMeters: 10500, isHub: true },
  { name: "Cota", coords: [4.8094, -74.1028], radiusMeters: 3500 },
  { name: "Chía", coords: [4.8616, -74.0587], radiusMeters: 4000 },
  { name: "Zipaquirá", coords: [5.0221, -74.0048], radiusMeters: 4500 },
];

interface CoverageMapProps {
  selectedCity: string | null;
  onSelectCity: (city: string | null) => void;
}

export function CoverageMap({ selectedCity, onSelectCity }: CoverageMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const zonesRef = useRef<Map<string, L.Circle>>(new Map());
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const onSelectRef = useRef(onSelectCity);
  onSelectRef.current = onSelectCity;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });
    mapRef.current = map;

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const bounds = L.latLngBounds(COVERAGE_CITIES.map((c) => c.coords));
    boundsRef.current = bounds;
    map.fitBounds(bounds, { padding: [46, 46] });

    const hub = COVERAGE_CITIES[0];
    COVERAGE_CITIES.slice(1).forEach((city) => {
      L.polyline([hub.coords, city.coords], {
        color: "#4CC3F0",
        weight: 1.5,
        opacity: 0.45,
        dashArray: "5 7",
      }).addTo(map);
    });

    COVERAGE_CITIES.forEach((city) => {
      const zone = L.circle(city.coords, {
        radius: city.radiusMeters,
        stroke: false,
        fillColor: city.isHub ? "#079DD6" : "#4CC3F0",
        fillOpacity: city.isHub ? 0.2 : 0.18,
      }).addTo(map);
      zonesRef.current.set(city.name, zone);

      const marker = L.circleMarker(city.coords, {
        radius: city.isHub ? 8 : 6,
        color: "#FFFFFF",
        weight: 2,
        fillColor: city.isHub ? "#079DD6" : "#4CC3F0",
        fillOpacity: 1,
      })
        .addTo(map)
        .bindTooltip(city.name, {
          permanent: true,
          direction: "top",
          offset: [0, -10],
          className: "cov-leaflet-label",
        });

      marker.on("click", () => {
        onSelectRef.current(city.name);
      });
      markersRef.current.set(city.name, marker);
    });

    return () => {
      zonesRef.current.clear();
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const bounds = boundsRef.current;
    if (!map || !bounds) return;

    COVERAGE_CITIES.forEach((city) => {
      const zone = zonesRef.current.get(city.name);
      const marker = markersRef.current.get(city.name);
      const active = selectedCity === city.name;

      zone?.setStyle({
        stroke: false,
        fillOpacity: active ? 0.34 : city.isHub ? 0.2 : 0.18,
      });

      marker?.setStyle({
        radius: active ? 10 : city.isHub ? 8 : 6,
        fillColor: active ? "#FFFFFF" : city.isHub ? "#079DD6" : "#4CC3F0",
      });
    });

    if (selectedCity) {
      const target = COVERAGE_CITIES.find((c) => c.name === selectedCity);
      if (target) {
        map.flyTo(target.coords, target.isHub ? 11 : 12, { duration: 0.7 });
      }
    } else {
      map.flyToBounds(bounds, { padding: [46, 46], duration: 0.7 });
    }
  }, [selectedCity]);

  return (
    <div className="cov-map-frame">
      <div
        ref={containerRef}
        className="cov-leaflet"
        aria-label="Mapa real de cobertura: Bogotá, Cota, Chía y Zipaquirá"
      />
      {selectedCity && (
        <button
          type="button"
          className="cov-reset-btn"
          onClick={() => onSelectCity(null)}
        >
          Ver toda la zona
        </button>
      )}
    </div>
  );
}
