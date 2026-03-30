import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import MapView, { type Region } from 'react-native-maps';

const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#0b0b0b' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8f8f8f' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0b0b0b' }] },
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#2c2c2c' }],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#141414' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#101010' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#1f1f1f' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#303030' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#161616' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#050505' }],
  },
];

const DEFAULT_REGION: Region = {
  latitude: -30.0332573,
  longitude: -51.1235253,
  latitudeDelta: 0.0025,
  longitudeDelta: 0.0025,
};

export default function MapaScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    const requestPermission = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    requestPermission();
  }, []);

  return (
    <View style={styles.screen}>
      {Platform.OS === 'web' ? (
        <View style={styles.webFallback} />
      ) : (
        <>
          <MapView
            style={StyleSheet.absoluteFill}
            initialRegion={DEFAULT_REGION}
            customMapStyle={DARK_MAP_STYLE}
            showsUserLocation
            showsMyLocationButton={false}
            showsCompass={false}
            showsScale={false}
            showsBuildings={false}
            showsIndoors={false}
            showsPointsOfInterest={false}
            showsTraffic={false}
            zoomEnabled
            pitchEnabled={false}
            rotateEnabled
            toolbarEnabled={false}
            loadingEnabled>
          </MapView>

          <View pointerEvents="none" style={styles.titleBadge}>
            <Text style={styles.titleBadgeText}>Uniritter Campus FAPA</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  webFallback: {
    flex: 1,
    backgroundColor: '#000000',
  },
  titleBadge: {
    position: 'absolute',
    top: 48,
    alignSelf: 'center',
    backgroundColor: 'rgba(12, 12, 12, 0.94)',
    borderWidth: 1,
    borderColor: '#3A3A3A',
    borderRadius: 0,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  titleBadgeText: {
    color: '#F5F5F5',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});