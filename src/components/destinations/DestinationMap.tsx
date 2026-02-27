import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import type { Destination } from '@/hooks/useDestinations';

// Fix default marker icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface DestinationMapProps {
  destinations: Destination[];
  language: 'en' | 'de';
  className?: string;
}

export function DestinationMap({ destinations, language, className = '' }: DestinationMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
    }).setView([48.7904, 11.4979], 7); // Center of Bavaria

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) map.removeLayer(layer);
    });

    destinations.forEach((dest) => {
      if (dest.latitude && dest.longitude) {
        const name = language === 'de' ? dest.name_de : dest.name_en;
        const teaser = language === 'de' ? dest.teaser_de : dest.teaser_en;
        
        const marker = L.marker([dest.latitude, dest.longitude]).addTo(map);
        marker.bindPopup(
          `<div style="min-width:150px">
            <strong style="font-size:14px">${name}</strong>
            ${dest.region ? `<br/><small style="color:#666">${dest.region}</small>` : ''}
            ${teaser ? `<br/><span style="font-size:12px;color:#444">${teaser.substring(0, 80)}…</span>` : ''}
            <br/><a href="/destinations/${dest.slug}" style="color:#2563eb;font-size:12px;font-weight:500">${language === 'de' ? 'Mehr erfahren →' : 'Learn more →'}</a>
          </div>`
        );
        marker.on('click', () => marker.openPopup());
      }
    });
  }, [destinations, language, navigate]);

  return (
    <div
      ref={mapRef}
      className={`w-full rounded-lg border bg-card overflow-hidden ${className}`}
      style={{ height: '450px' }}
    />
  );
}
