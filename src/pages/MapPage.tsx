import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef, useState } from "react";
import { useArchive } from "../context/ArchiveContext";

export function MapPage() {
  const { data, theme } = useArchive();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  const places = data.places;
  const activePlace = places[selectedIdx] ?? places[0];

  useEffect(() => {
    if (!mapElRef.current || mapRef.current || places.length === 0) return;

    const map = L.map(mapElRef.current, { scrollWheelZoom: false, zoomControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    const lineColor = theme === "dark" ? "#DBA970" : "#A95446";
    const coords = places.map((p) => [p.latitude, p.longitude] as [number, number]);
    L.polyline(coords, { color: lineColor, weight: 2, dashArray: "6 6", opacity: 0.85 }).addTo(map);
    if (coords.length >= 3) {
      L.polyline([coords[0], coords[2]], {
        color: lineColor,
        weight: 1,
        dashArray: "2 6",
        opacity: 0.45,
      }).addTo(map);
    }

    const pinIcon = L.divIcon({
      className: "editorial-pin-wrap",
      html: `<div class="editorial-pin"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });

    markersRef.current = places.map((p, idx) => {
      const m = L.marker([p.latitude, p.longitude], { icon: pinIcon }).addTo(map);
      m.bindPopup(`<div class="popup-city">${p.name}</div><div class="popup-sub">${p.region}</div>`);
      m.on("click", () => setSelectedIdx(idx));
      return m;
    });

    map.fitBounds(L.latLngBounds(coords), { padding: [46, 46] });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, [places, theme]);

  const focusCity = (idx: number) => {
    setSelectedIdx(idx);
    const map = mapRef.current;
    const p = places[idx];
    if (map && p) {
      map.flyTo([p.latitude, p.longitude], 11, { duration: 1.05 });
      markersRef.current[idx]?.openPopup();
    }
  };

  const focusSegment = (a: number, b: number) => {
    const map = mapRef.current;
    if (map && places[a] && places[b]) {
      map.fitBounds(
        L.latLngBounds([
          [places[a].latitude, places[a].longitude],
          [places[b].latitude, places[b].longitude],
        ]),
        { padding: [55, 55], maxZoom: 12 }
      );
    }
  };

  const fitAll = () => {
    const map = mapRef.current;
    if (map && places.length > 0) {
      map.flyToBounds(
        L.latLngBounds(places.map((p) => [p.latitude, p.longitude] as [number, number])),
        { padding: [46, 46], duration: 1.0 }
      );
    }
  };

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab VI · Peta Nyata</span>
          <h1>
            Tasikmalaya, Kawali &amp; <em>Tuban</em>
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Peta sungguhan buat ngelihat seberapa jauh sih kangennya acuu ke kamuu—ketuk nama kota
            atau jaraknya biar petanya terbang ke sana yaa, bubie.
          </p>
        </div>
      </div>

      <div className="atlas-layout">
        <div>
          <div className="real-map-frame">
            <div id="realMap" ref={mapElRef} aria-label="Peta interaktif Tasikmalaya, Kawali Ciamis, dan Tuban" />
          </div>
          <div className="map-toolbar">
            <div className="filter-tabs">
              {places.map((p, idx) => (
                <button
                  key={p.id}
                  className={`filter-tab ${selectedIdx === idx ? "active" : ""}`}
                  onClick={() => focusCity(idx)}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <button className="text-link" onClick={fitAll}>
              Lihat Semua Kota
            </button>
          </div>
        </div>

        {activePlace && (
          <div className="atlas-placard">
            <div className="plate-frame">
              <div className="plate-crop">
                <img src={activePlace.image_url} alt={activePlace.name} className={activePlace.crop_class} />
              </div>
            </div>
            <span className="mono-label accent-label">{activePlace.coord_label}</span>
            <h3>{activePlace.name}</h3>
            <p>{activePlace.description}</p>
          </div>
        )}
      </div>

      <div className="distance-ledger">
        <span className="mono-label accent-label">Pengukur Jarak Garis Lurus (Koordinat GPS Nyata)</span>
        <div className="dist-grid">
          <div className="dist-card" onClick={() => focusSegment(0, 1)}>
            <div className="dist-km">22,2 km</div>
            <span className="mono-label dist-pair">Tasikmalaya ↔ Kawali (Ciamis)</span>
            <p className="dist-note">Dekat banget di Priangan Timur (±45–60 menit aja)—tetap bikin acuu kangen terus.</p>
          </div>
          <div className="dist-card" onClick={() => focusSegment(1, 2)}>
            <div className="dist-km">409,8 km</div>
            <span className="mono-label dist-pair">Kawali (Ciamis) ↔ Tuban</span>
            <p className="dist-note">Lintas Jawa Barat ke Jawa Timur (±9–10 jam)—sejauh apa pun tetap tujuan pulang acuu.</p>
          </div>
          <div className="dist-card" onClick={() => focusSegment(0, 2)}>
            <div className="dist-km">426,8 km</div>
            <span className="mono-label dist-pair">Tasikmalaya ↔ Tuban</span>
            <p className="dist-note">Jauh banget kan bubie… tapi 208.718 pesan bikin acuu tetap kerasa nempel di sebelah kamuu.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
