import { useState, useEffect, useRef } from "react";

const CITY = "Valledupar, Colombia";
const CITY_CENTER = [10.4631, -73.2532];

const CATEGORIES = [
  { id: "all",         label: "Todo",          icon: "✦", color: "#F5A623" },
  { id: "musica",      label: "Música",         icon: "♪", color: "#E85D75" },
  { id: "gastronomia", label: "Gastronomía",    icon: "◎", color: "#4ECDC4" },
  { id: "deportes",    label: "Deportes",       icon: "◈", color: "#45B7D1" },
  { id: "arte",        label: "Arte & Cultura", icon: "◇", color: "#A78BFA" },
  { id: "fiestas",     label: "Fiestas",        icon: "★", color: "#F97316" },
  { id: "teatro",      label: "Teatro",         icon: "◉", color: "#34D399" },
  { id: "mercados",    label: "Mercados",       icon: "◆", color: "#FB923C" },
  { id: "educacion",   label: "Educación",      icon: "◑", color: "#60A5FA" },
];

function getCat(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[1];
}

async function fetchEvents({ category, query, city }) {
  const catLabel = category === "all" ? "todo tipo de eventos variados" : `eventos de ${getCat(category).label}`;
  const qPart = query ? ` relacionados con "${query}"` : "";
  const prompt = `Genera exactamente 6 eventos locales${qPart} de ${catLabel} en ${city} para los próximos 30 días.

Responde ÚNICAMENTE con un array JSON válido, sin markdown, sin backticks. Cada evento:
- id: string único
- titulo: string (nombre creativo)
- descripcion: string (2-3 oraciones interesantes)
- categoria: una de: musica, gastronomia, deportes, arte, fiestas, teatro, mercados, educacion
- fecha: ej "Sáb 26 Abr"
- hora: ej "7:00 PM"
- lugar: nombre verosímil en Valledupar
- precio: ej "Gratis", "$25.000 COP", "Entrada libre"
- destacado: boolean (true solo para 1)
- lat: number (latitud urbana de Valledupar, entre 10.44 y 10.50)
- lng: number (longitud urbana de Valledupar, entre -73.29 y -73.22)
- telefono: string (ej "+57 311 234 5678")
- emoji: string (un emoji representativo del evento)`;

const res = await fetch("/api/events", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt }),
});
const data = await res.json();
return JSON.parse(data.text.replace(/```json|```/g, "").trim());
}
const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Outfit:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html,body{background:#0D0D0F;color:#F0EDE8;font-family:'Outfit',sans-serif;}
.app{min-height:100vh;background:#0D0D0F;overflow-x:hidden;position:relative;}
.noise{position:fixed;inset:0;opacity:.03;pointer-events:none;z-index:0;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
.hero{position:relative;z-index:1;padding:40px 24px 0;max-width:860px;margin:0 auto;}
.city-pill{display:inline-flex;align-items:center;gap:7px;font-size:10px;font-weight:600;
  letter-spacing:3px;text-transform:uppercase;color:#F5A623;
  border:1px solid rgba(245,166,35,.3);padding:5px 13px;border-radius:100px;margin-bottom:16px;}
.dot{width:6px;height:6px;background:#F5A623;border-radius:50%;animation:blink 2s ease-in-out infinite;}
@keyframes blink{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.3;transform:scale(.7);}}
.hero h1{font-family:'Cormorant Garamond',serif;font-size:clamp(38px,7.5vw,66px);font-weight:700;
  line-height:1.0;letter-spacing:-1px;margin-bottom:10px;}
.hero h1 em{font-style:italic;color:#F5A623;}
.hero p{font-size:13.5px;color:rgba(240,237,232,.42);font-weight:300;line-height:1.65;
  margin-bottom:24px;max-width:400px;}
.search-row{display:flex;gap:9px;}
.search-input{flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);
  border-radius:11px;padding:12px 17px;color:#F0EDE8;font-family:'Outfit',sans-serif;
  font-size:13.5px;outline:none;transition:border-color .2s;}
.search-input::placeholder{color:rgba(240,237,232,.28);}
.search-input:focus{border-color:rgba(245,166,35,.4);}
.search-btn{background:#F5A623;border:none;border-radius:11px;padding:12px 20px;
  color:#0D0D0F;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;
  cursor:pointer;transition:opacity .2s,transform .1s;white-space:nowrap;}
.search-btn:hover{opacity:.9;}
.search-btn:active{transform:scale(.97);}
.search-btn:disabled{opacity:.4;cursor:not-allowed;}
.toolbar{position:relative;z-index:1;max-width:860px;margin:0 auto;
  padding:20px 24px 0;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.cats-wrap{display:flex;gap:6px;flex-wrap:wrap;flex:1;}
.cat-row{display:flex;align-items:center;gap:2px;}
.cat-btn{display:flex;align-items:center;gap:5px;padding:6px 13px;border-radius:100px;
  border:1px solid rgba(255,255,255,.11);background:transparent;
  color:rgba(240,237,232,.52);font-family:'Outfit',sans-serif;font-size:12px;
  font-weight:500;cursor:pointer;transition:all .18s;}
.cat-btn:hover{border-color:rgba(255,255,255,.24);color:#F0EDE8;}
.cat-btn.active{color:#0D0D0F;border-color:transparent;}
.cat-icon{font-size:10px;}
.fav-btn{background:none;border:none;cursor:pointer;font-size:13px;padding:2px;
  opacity:.38;transition:opacity .2s,transform .15s;line-height:1;color:#F0EDE8;}
.fav-btn:hover{opacity:.75;}
.fav-btn.on{opacity:1;color:#E85D75;}
.fav-btn:active{transform:scale(1.35);}
.view-toggle{display:flex;gap:3px;background:rgba(255,255,255,.055);
  border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:3px;flex-shrink:0;}
.vt-btn{display:flex;align-items:center;gap:5px;padding:6px 11px;border-radius:7px;
  border:none;background:transparent;color:rgba(240,237,232,.45);
  font-family:'Outfit',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all .18s;}
.vt-btn.active{background:rgba(245,166,35,.15);color:#F5A623;}
.vt-btn:hover:not(.active){color:#F0EDE8;}
.divider{max-width:860px;margin:16px auto 0;padding:0 24px;}
.divider hr{border:none;border-top:1px solid rgba(255,255,255,.07);}
.results-bar{max-width:860px;margin:14px auto 4px;padding:0 24px;
  display:flex;align-items:center;justify-content:space-between;}
.results-label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:rgba(240,237,232,.22);font-weight:500;}
.results-count{font-size:10px;color:rgba(240,237,232,.22);}
.events-grid{position:relative;z-index:1;max-width:860px;margin:0 auto;
  padding:10px 24px 80px;display:grid;
  grid-template-columns:repeat(auto-fill,minmax(245px,1fr));gap:13px;}
.event-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:15px;overflow:hidden;transition:transform .2s,border-color .2s;cursor:pointer;
  animation:fadeUp .32s ease both;}
@keyframes fadeUp{from{opacity:0;transform:translateY(13px);}to{opacity:1;transform:translateY(0);}}
.event-card:hover{transform:translateY(-3px);border-color:rgba(255,255,255,.15);}
.card-stripe{height:3px;width:100%;}
.card-body{padding:15px 17px 17px;}
.card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;}
.card-cat{font-size:9.5px;letter-spacing:2px;text-transform:uppercase;font-weight:600;}
.card-date{font-size:10.5px;color:rgba(240,237,232,.36);}
.card-emoji{font-size:26px;margin-bottom:7px;display:block;line-height:1.1;}
.card-title{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:700;
  line-height:1.2;color:#F0EDE8;margin-bottom:6px;}
.card-desc{font-size:12px;color:rgba(240,237,232,.45);line-height:1.55;margin-bottom:13px;
  display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}
.card-footer{display:flex;align-items:center;justify-content:space-between;
  padding-top:11px;border-top:1px solid rgba(255,255,255,.06);}
.card-loc{display:flex;align-items:center;gap:4px;font-size:11px;color:rgba(240,237,232,.36);overflow:hidden;}
.card-loc span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100px;}
.card-right{display:flex;flex-direction:column;align-items:flex-end;gap:2px;}
.card-time{font-size:11px;color:rgba(240,237,232,.52);font-weight:500;}
.card-price{font-size:11px;font-weight:600;}
.feat-badge{display:inline-flex;align-items:center;gap:3px;font-size:9px;font-weight:700;
  letter-spacing:1.5px;text-transform:uppercase;background:rgba(245,166,35,.12);
  color:#F5A623;border:1px solid rgba(245,166,35,.26);padding:2px 6px;border-radius:4px;}
.loading-state{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;
  padding:60px 0;gap:13px;}
.spinner{width:32px;height:32px;border:2px solid rgba(245,166,35,.18);
  border-top-color:#F5A623;border-radius:50%;animation:spin .75s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.loading-text{font-size:13px;color:rgba(240,237,232,.32);font-weight:300;}
.empty-state{grid-column:1/-1;text-align:center;padding:60px 0;}
.empty-icon{font-size:34px;margin-bottom:12px;opacity:.32;}
.empty-title{font-family:'Cormorant Garamond',serif;font-size:21px;color:rgba(240,237,232,.38);margin-bottom:5px;}
.empty-sub{font-size:12px;color:rgba(240,237,232,.22);}
.map-wrapper{position:relative;z-index:1;max-width:860px;margin:10px auto 80px;padding:0 24px;}
.map-container{width:100%;height:500px;border-radius:15px;overflow:hidden;
  border:1px solid rgba(255,255,255,.1);}
.map-hint{text-align:center;font-size:11px;color:rgba(240,237,232,.28);padding:8px 0 0;}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:1000;
  display:flex;align-items:center;justify-content:center;padding:20px;
  animation:fadeIn .18s ease;}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
.modal-card{background:#18181C;border:1px solid rgba(255,255,255,.12);
  border-radius:20px;width:100%;max-width:460px;overflow:hidden;
  animation:slideUp .22s ease;}
@keyframes slideUp{from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);}}
.modal-stripe{height:4px;width:100%;}
.modal-body{padding:22px 24px 24px;}
.modal-header{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:14px;}
.modal-emoji{font-size:38px;line-height:1;}
.modal-close{background:rgba(255,255,255,.08);border:none;border-radius:8px;
  width:30px;height:30px;display:flex;align-items:center;justify-content:center;
  cursor:pointer;color:rgba(240,237,232,.55);font-size:16px;transition:background .18s;flex-shrink:0;}
.modal-close:hover{background:rgba(255,255,255,.15);color:#F0EDE8;}
.modal-cat{font-size:9.5px;letter-spacing:2.5px;text-transform:uppercase;font-weight:600;margin-bottom:5px;}
.modal-title{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:700;
  line-height:1.1;color:#F0EDE8;margin-bottom:12px;}
.modal-desc{font-size:13.5px;color:rgba(240,237,232,.52);line-height:1.65;margin-bottom:18px;}
.modal-info{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-bottom:20px;}
.info-chip{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);
  border-radius:9px;padding:9px 12px;}
.info-chip-label{font-size:9px;letter-spacing:2px;text-transform:uppercase;
  color:rgba(240,237,232,.28);font-weight:600;margin-bottom:3px;}
.info-chip-val{font-size:13px;color:#F0EDE8;font-weight:500;line-height:1.3;}
.full-col{grid-column:1/-1;}
.modal-actions{display:flex;gap:9px;}
.action-btn{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;
  padding:12px;border-radius:11px;border:none;font-family:'Outfit',sans-serif;
  font-size:13px;font-weight:600;cursor:pointer;transition:opacity .18s,transform .1s;}
.action-btn:hover{opacity:.9;}
.action-btn:active{transform:scale(.97);}
.btn-wa{background:#25D366;color:#fff;}
.btn-map{background:rgba(255,255,255,.09);color:#F0EDE8;border:1px solid rgba(255,255,255,.11);}
.btn-map:hover{background:rgba(255,255,255,.14);}
`;

function PinIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function WAIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.556 4.118 1.523 5.85L.057 23.928l6.235-1.635A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.659-.52-5.176-1.427l-.371-.22-3.702.971.987-3.604-.241-.381A9.96 9.96 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

function EventModal({ event, onClose, onShare, onMap }) {
  const cat = getCat(event.categoria);
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        <div className="modal-stripe" style={{ background: cat.color }} />
        <div className="modal-body">
          <div className="modal-header">
            <span className="modal-emoji">{event.emoji || cat.icon}</span>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
          <div className="modal-cat" style={{ color: cat.color }}>{cat.label}</div>
          <div className="modal-title">{event.titulo}</div>
          <div className="modal-desc">{event.descripcion}</div>
          <div className="modal-info">
            <div className="info-chip">
              <div className="info-chip-label">Fecha</div>
              <div className="info-chip-val">{event.fecha}</div>
            </div>
            <div className="info-chip">
              <div className="info-chip-label">Hora</div>
              <div className="info-chip-val">{event.hora}</div>
            </div>
            <div className="info-chip">
              <div className="info-chip-label">Lugar</div>
              <div className="info-chip-val" style={{ fontSize: 12 }}>{event.lugar}</div>
            </div>
            <div className="info-chip">
              <div className="info-chip-label">Precio</div>
              <div className="info-chip-val" style={{ color: cat.color }}>{event.precio}</div>
            </div>
            {event.telefono && (
              <div className="info-chip full-col">
                <div className="info-chip-label">Contacto</div>
                <div className="info-chip-val">{event.telefono}</div>
              </div>
            )}
          </div>
          <div className="modal-actions">
            <button className="action-btn btn-wa" onClick={() => onShare(event)}>
              <WAIcon /> Compartir
            </button>
            <button className="action-btn btn-map" onClick={onMap}>
              <MapIcon /> Ver en mapa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("grid");
  const [activeCategory, setActiveCategory] = useState("all");
  const [inputVal, setInputVal] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [favorites, setFavorites] = useState(new Set());
  const [leafletReady, setLeafletReady] = useState(false);

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef(null);

  // Load Leaflet dynamically
  useEffect(() => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    js.onload = () => setLeafletReady(true);
    document.head.appendChild(js);
  }, []);

  // Persist favorites
  useEffect(() => {
    (async () => {
      try {
        useEffect(() => {
          try {
            const saved = localStorage.getItem("evt-favs");
            if (saved) setFavorites(new Set(JSON.parse(saved)));
          } catch {}
        }, []);
      } catch {}
    })();
  }, []);

  // Init / update map
  useEffect(() => {
    if (!leafletReady || view !== "map" || !mapContainerRef.current) return;
    const L = window.L;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current, { center: CITY_CENTER, zoom: 14 });
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: "©OpenStreetMap ©CartoDB", maxZoom: 19,
      }).addTo(mapInstanceRef.current);
      markersRef.current = L.layerGroup().addTo(mapInstanceRef.current);
    }

    markersRef.current.clearLayers();
    events.forEach(ev => {
      if (!ev.lat || !ev.lng) return;
      const cat = getCat(ev.categoria);
      const icon = L.divIcon({
        className: "",
        html: `<div style="background:${cat.color};width:22px;height:22px;border-radius:50%;
          border:2.5px solid rgba(255,255,255,.85);box-shadow:0 3px 14px rgba(0,0,0,.55);
          display:flex;align-items:center;justify-content:center;font-size:11px;cursor:pointer;"
        >${ev.emoji || "●"}</div>`,
        iconSize: [22, 22], iconAnchor: [11, 11],
      });
      L.marker([ev.lat, ev.lng], { icon })
        .addTo(markersRef.current)
        .on("click", () => setSelectedEvent(ev));
    });

    setTimeout(() => mapInstanceRef.current?.invalidateSize(), 150);
  }, [leafletReady, view, events]);

  const loadEvents = async (cat, query) => {
    setLoading(true);
    setHasSearched(true);
    try { setEvents(await fetchEvents({ category: cat, query, city: CITY })); }
    catch { setEvents([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadEvents("all", ""); }, []);

  const handleCategory = id => { setActiveCategory(id); loadEvents(id, searchQuery); };
  const handleSearch = () => { setSearchQuery(inputVal); loadEvents(activeCategory, inputVal); };
  const handleKey = e => e.key === "Enter" && handleSearch();

  const toggleFav = async id => {
    const next = new Set(favorites);
    next.has(id) ? next.delete(id) : next.add(id);
    setFavorites(next);
    try { localStorage.setItem("evt-favs", JSON.stringify([...next])); } catch {}
  };

  const shareWA = ev => {
    const txt = `*${ev.titulo}*\n\n📅 ${ev.fecha} · ${ev.hora}\n📍 ${ev.lugar}\n💰 ${ev.precio}\n\n${ev.descripcion}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, "_blank");
  };

  // Favorites bubble up
  const sortedCats = [
    CATEGORIES[0],
    ...CATEGORIES.slice(1).sort((a, b) => (favorites.has(b.id) ? 1 : 0) - (favorites.has(a.id) ? 1 : 0)),
  ];

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="noise" />

        <div className="hero">
          <div className="city-pill">
            <span className="dot" /> {CITY}
          </div>
          <h1>¿Qué hacer<br />esta <em>semana?</em></h1>
          <p>Descubre eventos en tu ciudad, filtra por categoría, guarda tus favoritas y comparte planes por WhatsApp.</p>
          <div className="search-row">
            <input className="search-input" placeholder="Busca un evento, artista o lugar..."
              value={inputVal} onChange={e => setInputVal(e.target.value)} onKeyDown={handleKey} />
            <button className="search-btn" onClick={handleSearch} disabled={loading}>
              {loading ? "..." : "Buscar"}
            </button>
          </div>
        </div>

        <div className="toolbar">
          <div className="cats-wrap">
            {sortedCats.map(cat => (
              <div key={cat.id} className="cat-row">
                <button
                  className={`cat-btn ${activeCategory === cat.id ? "active" : ""}`}
                  style={activeCategory === cat.id ? { background: cat.color } : {}}
                  onClick={() => handleCategory(cat.id)}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  {cat.label}
                  {cat.id !== "all" && favorites.has(cat.id) && (
                    <span style={{ fontSize: 9, marginLeft: 1 }}>♥</span>
                  )}
                </button>
                {cat.id !== "all" && (
                  <button
                    className={`fav-btn ${favorites.has(cat.id) ? "on" : ""}`}
                    onClick={() => toggleFav(cat.id)}
                    title={favorites.has(cat.id) ? "Quitar favorito" : "Marcar como favorita"}
                  >
                    {favorites.has(cat.id) ? "♥" : "♡"}
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="view-toggle">
            <button className={`vt-btn ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")}>
              <GridIcon /> Lista
            </button>
            <button className={`vt-btn ${view === "map" ? "active" : ""}`} onClick={() => setView("map")}>
              <MapIcon /> Mapa
            </button>
          </div>
        </div>

        <div className="divider"><hr /></div>

        {hasSearched && (
          <div className="results-bar">
            <span className="results-label">Eventos</span>
            {!loading && <span className="results-count">{events.length} encontrados</span>}
          </div>
        )}

        {/* GRID VIEW */}
        {view === "grid" && (
          <div className="events-grid">
            {loading ? (
              <div className="loading-state">
                <div className="spinner" />
                <span className="loading-text">Buscando los mejores planes...</span>
              </div>
            ) : events.length === 0 && hasSearched ? (
              <div className="empty-state">
                <div className="empty-icon">◎</div>
                <div className="empty-title">Sin eventos</div>
                <div className="empty-sub">Intenta con otra categoría o búsqueda</div>
              </div>
            ) : (
              events.map((ev, i) => {
                const cat = getCat(ev.categoria);
                return (
                  <div key={ev.id || i} className="event-card"
                    style={{ animationDelay: `${i * 50}ms` }}
                    onClick={() => setSelectedEvent(ev)}
                  >
                    <div className="card-stripe" style={{ background: cat.color }} />
                    <div className="card-body">
                      <div className="card-top">
                        <span className="card-cat" style={{ color: cat.color }}>{cat.label}</span>
                        {ev.destacado && <span className="feat-badge">✦ Destacado</span>}
                        <span className="card-date">{ev.fecha}</span>
                      </div>
                      <span className="card-emoji">{ev.emoji || cat.icon}</span>
                      <div className="card-title">{ev.titulo}</div>
                      <div className="card-desc">{ev.descripcion}</div>
                      <div className="card-footer">
                        <span className="card-loc">
                          <PinIcon />
                          <span>{ev.lugar}</span>
                        </span>
                        <div className="card-right">
                          <span className="card-time">{ev.hora}</span>
                          <span className="card-price" style={{ color: cat.color }}>{ev.precio}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* MAP VIEW */}
        {view === "map" && (
          <div className="map-wrapper">
            <div className="map-container" ref={mapContainerRef} />
            <div className="map-hint">Toca un marcador para ver los detalles del evento</div>
          </div>
        )}

        {/* MODAL */}
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            onShare={shareWA}
            onMap={() => { setView("map"); setSelectedEvent(null); }}
          />
        )}
      </div>
    </>
  );
}
