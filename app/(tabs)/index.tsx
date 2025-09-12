import { AppleMaps, GoogleMaps } from "expo-maps";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";

export default function index() {
 
  const camera = useMemo(
    () => ({ coordinates: { latitude: 40.7484, longitude: -73.9857 }, zoom: 12 }),
    []
  );

  return (
    <View style={styles.container}>
      {/* {Platform.OS === "ios" ? (
        <AppleMaps.View style={styles.map} cameraPosition={camera} />
      ) : (
        <GoogleMaps.View style={styles.map} cameraPosition={camera} />
      )} */}
      <GoogleMaps.View style={styles.map} cameraPosition={camera} />
      <AppleMaps.View style={styles.map} cameraPosition={camera} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },                
  map: { ...StyleSheet.absoluteFillObject } 
});
