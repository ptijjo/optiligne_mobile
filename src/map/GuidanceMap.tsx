import type { GuidanceState, StartSession } from '@/features/guidance/types';
import { boundsFromCoordinates } from '@/map/bounds';
import { optiligneMapStyle } from '@/map/map-style';
import { MinibusMarker, busMarkerRotation } from '@/map/MinibusMarker';
import { pointerColor } from '@/map/pointer';
import { isSameStopName } from '@/map/stop-match';
import { legFracsBetweenStops, sliceLineByFrac, type LonLat } from '@/map/route-slice';
import { StopScheduleMarker } from '@/map/StopScheduleMarker';
import { routeHalo, routeLine, routeRest } from '@/map/style';
import { shouldUpdateFollowCamera } from '@/map/smooth-pose';
import { useSmoothedPose } from '@/map/useSmoothedPose';
import { useEffect, useMemo, useRef, useState, Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE, type Region } from 'react-native-maps';

const METZ = { latitude: 49.119, longitude: 6.177 };
/** Zoom navigation (Google Maps) — véhicule centré, cap vers le haut de l’écran. */
const FOLLOW_ZOOM = 17;

type LatLng = { latitude: number; longitude: number };

type GuidanceMapProps = {
  session: StartSession;
  state: GuidanceState;
  heading: number;
  coordinate?: [number, number];
  followUser?: boolean;
  nextStop?: string;
  /** Progression API sur le shape (0–1). */
  frac?: number;
};

function toLatLng(coord: [number, number]): LatLng {
  return { latitude: coord[1], longitude: coord[0] };
}

function regionFromBounds(
  bounds: { ne: [number, number]; sw: [number, number] },
): Region {
  const latDelta = Math.max(0.02, (bounds.ne[1] - bounds.sw[1]) * 1.6);
  const lonDelta = Math.max(0.02, (bounds.ne[0] - bounds.sw[0]) * 1.6);
  return {
    latitude: (bounds.ne[1] + bounds.sw[1]) / 2,
    longitude: (bounds.ne[0] + bounds.sw[0]) / 2,
    latitudeDelta: latDelta,
    longitudeDelta: lonDelta,
  };
}

export function GuidanceMap({
  session,
  state,
  heading,
  coordinate,
  followUser = false,
  nextStop = '',
  frac = 0,
}: GuidanceMapProps) {
  const mapRef = useRef<MapView>(null);
  const lastCameraRef = useRef<{ lat: number; lon: number; heading: number } | null>(null);
  const [trackBus, setTrackBus] = useState(true);
  const [trackStops, setTrackStops] = useState(true);
  const smoothed = useSmoothedPose(coordinate, heading);
  const busColor = pointerColor(state);

  const stops = useMemo(
    () => (session.stops ?? []).filter((stop) => Number.isFinite(stop.lat) && Number.isFinite(stop.lon)),
    [session.stops],
  );
  const shapeCoords = useMemo(
    () =>
      (session.shape?.coordinates ?? []).filter(
        (c) => Number.isFinite(c[0]) && Number.isFinite(c[1]),
      ) as LonLat[],
    [session.shape?.coordinates],
  );
  const coords = useMemo((): LonLat[] => {
    if (shapeCoords.length >= 2) {
      return shapeCoords;
    }
    if (stops.length >= 2) {
      return stops.map((s) => [s.lon, s.lat] as LonLat);
    }
    return shapeCoords;
  }, [shapeCoords, stops]);

  const activeLeg = useMemo(() => {
    if (!nextStop || stops.length === 0) {
      return { from: 0, to: 1 };
    }
    const idx = stops.findIndex((s) => isSameStopName(s.name, nextStop));
    if (idx < 0) {
      return { from: 0, to: 1 };
    }
    return legFracsBetweenStops(stops.length, idx, (i) => stops[i]?.frac);
  }, [stops, nextStop]);

  const activeCoords = useMemo(() => {
    if (coords.length < 2) {
      return [] as LonLat[];
    }
    // Sans guidage live : tout le tracé en bleu.
    if (!followUser && !(frac > 0) && !nextStop) {
      return coords;
    }
    // Chemin complet entre l’arrêt précédent et le prochain (îlots, détours, ronds-points).
    return sliceLineByFrac(coords, activeLeg.from, activeLeg.to);
  }, [coords, frac, followUser, nextStop, activeLeg]);

  const bounds = boundsFromCoordinates(coords);
  const fallbackLonLat =
    coordinate ?? coords[0] ?? (stops[0] ? ([stops[0].lon, stops[0].lat] as LonLat) : null);
  const arrowAt = smoothed
    ? { latitude: smoothed.latitude, longitude: smoothed.longitude }
    : fallbackLonLat
      ? toLatLng(fallbackLonLat)
      : METZ;
  const busHeading = smoothed?.heading ?? heading;
  const routePoints = useMemo(() => coords.map(toLatLng), [coords]);
  const activePoints = useMemo(() => activeCoords.map(toLatLng), [activeCoords]);

  const initialRegion = bounds
    ? regionFromBounds(bounds)
    : { ...arrowAt, latitudeDelta: 0.08, longitudeDelta: 0.08 };

  useEffect(() => {
    if (!bounds || routePoints.length < 2 || followUser) {
      return;
    }
    mapRef.current?.fitToCoordinates(routePoints, {
      edgePadding: { top: 150, right: 40, bottom: 56, left: 40 },
      animated: true,
    });
  }, [bounds, routePoints, followUser]);

  useEffect(() => {
    if (!followUser || !smoothed) {
      return;
    }
    const next = {
      lat: smoothed.latitude,
      lon: smoothed.longitude,
      heading: smoothed.heading,
    };
    if (!shouldUpdateFollowCamera(lastCameraRef.current, next)) {
      return;
    }
    lastCameraRef.current = next;
    mapRef.current?.animateCamera(
      {
        center: { latitude: next.lat, longitude: next.lon },
        heading: next.heading,
        pitch: 0,
        zoom: FOLLOW_ZOOM,
      },
      { duration: 480 },
    );
  }, [followUser, smoothed?.latitude, smoothed?.longitude, smoothed?.heading]);

  useEffect(() => {
    setTrackBus(true);
    const timer = setTimeout(() => setTrackBus(false), 350);
    return () => clearTimeout(timer);
  }, [state, busHeading, arrowAt.latitude, arrowAt.longitude, nextStop]);

  useEffect(() => {
    setTrackStops(true);
    const timer = setTimeout(() => setTrackStops(false), 900);
    return () => clearTimeout(timer);
  }, [stops, nextStop]);

  return (
    <View testID="guidance-map" style={styles.fill}>
      <MapView
        ref={mapRef}
        style={styles.fill}
        provider={PROVIDER_GOOGLE}
        customMapStyle={optiligneMapStyle}
        initialRegion={initialRegion}
        mapType="standard"
        rotateEnabled={false}
        pitchEnabled={false}
        toolbarEnabled={false}
        showsPointsOfInterest={false}
        showsBuildings={false}
        showsTraffic={false}
        showsIndoors={false}
        showsCompass
        moveOnMarkerPress={false}
      >
        {routePoints.length >= 2 ? (
          <Polyline
            coordinates={routePoints}
            strokeColor={routeRest.strokeColor}
            strokeWidth={routeRest.strokeWidth}
            lineCap="round"
            lineJoin="round"
            zIndex={1}
            geodesic
          />
        ) : null}
        {activePoints.length >= 2 ? (
          <>
            <Polyline
              coordinates={activePoints}
              strokeColor={routeHalo.strokeColor}
              strokeWidth={routeHalo.strokeWidth}
              lineCap="round"
              lineJoin="round"
              zIndex={2}
              geodesic
            />
            <Polyline
              coordinates={activePoints}
              strokeColor={routeLine.strokeColor}
              strokeWidth={routeLine.strokeWidth}
              lineCap="round"
              lineJoin="round"
              zIndex={3}
              geodesic
            />
          </>
        ) : null}
        {stops.map((stop, index) => {
          const center = { latitude: stop.lat, longitude: stop.lon };
          const isNext = Boolean(nextStop) && isSameStopName(stop.name, nextStop);
          return (
            <Fragment key={`${stop.sequence}-${stop.name}-${stop.lon}-${stop.lat}-${index}`}>
              <Marker
                coordinate={center}
                anchor={{ x: 0.5, y: 0.5 }}
                zIndex={isNext ? 5 : 3}
                tracksViewChanges={trackStops}
                tappable={false}
              >
                <StopScheduleMarker
                  name={stop.name}
                  arrivalSec={stop.arrivalSec}
                  isNext={isNext}
                />
              </Marker>
            </Fragment>
          );
        })}
        <Marker
          coordinate={arrowAt}
          anchor={{ x: 0.5, y: 0.5 }}
          flat
          rotation={busMarkerRotation(busHeading)}
          zIndex={10}
          tracksViewChanges={trackBus}
          tappable={false}
        >
          <MinibusMarker color={busColor} />
        </Marker>
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
