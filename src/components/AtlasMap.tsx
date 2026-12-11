'use client';

import { useEffect, useRef, useState } from 'react';
import type { HistoricalBoundaryCollection } from '@/data/historicalBoundaries';

export type AtlasEvent = {
  year: number;
  endYear?: number;
  dateLabel?: string;
  title: string;
  place: string;
  category: string;
  text?: string;
  coordinates: [number, number];
};

type Props = { events: AtlasEvent[]; year: number; layers: string[]; boundaries: HistoricalBoundaryCollection };

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character] ?? character);

export default function AtlasMap({ events, year, layers, boundaries }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import('leaflet').Map | null>(null);
  const markerLayerRef = useRef<import('leaflet').LayerGroup | null>(null);
  const boundaryLayerRef = useRef<import('leaflet').GeoJSON | null>(null);
  const [tileWarning, setTileWarning] = useState(false);

  useEffect(() => {
    let disposed = false;
    let resizeObserver: ResizeObserver | undefined;
    let leafletMap: import('leaflet').Map | undefined;

    const initialize = async () => {
      if (!host.current || mapRef.current) return;
      const L = (await import('leaflet')).default;
      if (disposed || !host.current) return;

      leafletMap = L.map(host.current, {
        zoomControl: false,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        boxZoom: true,
        keyboard: true,
        preferCanvas: true,
        minZoom: 3,
        maxZoom: 12,
        maxBounds: [[-40, -76], [8, -32]],
        maxBoundsViscosity: 0.75
      }).setView([-14.5, -52], 4);

      const openStreetMapTiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        subdomains: 'abc',
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
        crossOrigin: true
      });
      const cartoTiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        crossOrigin: true
      });
      let fallbackActivated = false;
      openStreetMapTiles.on('tileerror', () => {
        if (fallbackActivated || !leafletMap) return;
        fallbackActivated = true;
        leafletMap.removeLayer(openStreetMapTiles);
        cartoTiles.addTo(leafletMap);
        setTileWarning(true);
      });
      cartoTiles.on('tileload', () => setTileWarning(false));
      openStreetMapTiles.addTo(leafletMap);

      L.control.zoom({ position: 'topright' }).addTo(leafletMap);
      L.control.scale({ position: 'bottomleft', imperial: false, metric: true }).addTo(leafletMap);

      markerLayerRef.current = L.layerGroup().addTo(leafletMap);
      boundaryLayerRef.current = L.geoJSON(undefined, {
        style: { color: '#2f91bb', weight: 2, opacity: 0.9, fillColor: '#42a9d5', fillOpacity: 0.12 }
      }).addTo(leafletMap);
      mapRef.current = leafletMap;

      leafletMap.on('tileerror', () => setTileWarning(true));
      leafletMap.on('tileload', () => setTileWarning(false));
      resizeObserver = new ResizeObserver(() => leafletMap?.invalidateSize({ pan: false }));
      resizeObserver.observe(host.current);
      requestAnimationFrame(() => leafletMap?.invalidateSize({ pan: false }));
    };

    initialize().catch(() => setTileWarning(true));

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      leafletMap?.remove();
      mapRef.current = null;
      markerLayerRef.current = null;
      boundaryLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const update = async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !markerLayerRef.current || !mapRef.current) return;
      markerLayerRef.current.clearLayers();

      const filtered = events.filter(event => event.year <= year && layers.includes(event.category));
      const grouped = new Map<string, AtlasEvent[]>();
      filtered.forEach(event => {
        const key = event.coordinates.join(',');
        const group = grouped.get(key) ?? [];
        group.push(event);
        grouped.set(key, group);
      });

      grouped.forEach(group => {
        const [longitude, latitude] = group[0].coordinates;
        const hasRevolt = group.some(event => event.category === 'Revoltas');
        const ongoing = group.some(event => typeof event.endYear === 'number' && event.year <= year && event.endYear >= year);
        const icon = L.divIcon({
          className: 'atlasLeafletMarkerShell',
          html: '<span class="atlasLeafletMarker ' + (hasRevolt ? 'is-revolt' : 'is-politics') + (ongoing ? ' is-ongoing' : '') + '">' +
            (group.length > 1 ? '<b>' + group.length + '</b>' : '') + '</span>',
          iconSize: group.length > 1 ? [38, 38] : [28, 28],
          iconAnchor: group.length > 1 ? [19, 19] : [14, 14]
        });

        const content = group
          .slice()
          .sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'pt-BR'))
          .map(event => {
            const active = typeof event.endYear === 'number' && event.year <= year && event.endYear >= year;
            const status = active ? 'Em curso no ano selecionado' : event.year < year ? 'Registro anterior' : 'Acontecimento do ano';
            return '<article class="atlasPopupEvent">' +
              '<small>' + escapeHtml(event.dateLabel ?? (event.endYear ? event.year + '–' + event.endYear : String(event.year))) + ' · ' + escapeHtml(event.category) + '</small>' +
              '<h3>' + escapeHtml(event.title) + '</h3>' +
              '<p class="atlasPopupPlace">' + escapeHtml(event.place) + '</p>' +
              '<p>' + escapeHtml(event.text ?? 'Registro histórico em catálogo.') + '</p>' +
              '<span>' + status + '</span>' +
              '</article>';
          }).join('<div class="atlasPopupDivider"></div>');

        L.marker([latitude, longitude], { icon, keyboard: true, title: group.map(event => event.title).join(' · ') })
          .bindPopup('<div class="atlasPopup">' + content +
            '<small class="atlasPopupNote">Localização aproximada para orientação. O marcador não representa fronteira nem extensão territorial.</small></div>',
            { maxWidth: 360, minWidth: 220, maxHeight: 360, closeButton: true, autoPan: true })
          .addTo(markerLayerRef.current!);
      });
    };
    update().catch(() => setTileWarning(true));
    return () => { cancelled = true; };
  }, [events, year, layers]);

  useEffect(() => {
    if (!boundaryLayerRef.current) return;
    boundaryLayerRef.current.clearLayers();
    if (boundaries.features.length) boundaryLayerRef.current.addData(boundaries as never);
  }, [boundaries, year]);

  return (
    <div className="atlasMapRoot">
      <div ref={host} className="atlasMap" role="region" aria-label="Mapa interativo do Brasil com marcadores de acontecimentos históricos" />
      <div className="mapContextLabel">MAPA INTERATIVO · REFERÊNCIA GEOGRÁFICA ATUAL</div>
      {tileWarning && <div className="atlasMapNotice" role="status">A base cartográfica está tentando reconectar. Os marcadores e as fichas históricas permanecem disponíveis quando o mapa termina de carregar.</div>}
      {boundaries.features.length > 0 && <div className="historicalBoundaryMapLabel">LIMITES HISTÓRICOS · FEIÇÕES APROVADAS</div>}
    </div>
  );
}
