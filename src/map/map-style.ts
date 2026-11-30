type MapStyleElement = {
  featureType?: string;
  elementType?: string;
  stylers: Array<Record<string, string>>;
};

/**
 * Fond Google Maps épuré OptiLigne : routes douces, POI masqués, contraste pour le tracé bleu.
 */
export const optiligneMapStyle: MapStyleElement[] = [
  { elementType: 'geometry', stylers: [{ color: '#f2f5f8' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#5c6b7a' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#f2f5f8' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e4efe6' }, { visibility: 'on' }] },
  { featureType: 'poi.park', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#d5dde5' }] },
  { featureType: 'road', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { featureType: 'road.arterial', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dde7f5' }] },
  { featureType: 'road.highway', elementType: 'geometry.stroke', stylers: [{ color: '#b8c9e0' }] },
  { featureType: 'road.local', elementType: 'labels', stylers: [{ visibility: 'simplified' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9ddf0' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#6a8fad' }] },
];
