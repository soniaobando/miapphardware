import React from "react";
import { Text, View } from "react-native";
import useCamera from "../../hooks/useCamera";
import useLocation from "../../hooks/useLocation";

export default function HomeScreen() {

  const location = useLocation();
  const cameraPermission = useCamera();

  if (cameraPermission === null) {
    return <Text>Solicitando permisos...</Text>;
  }

  if (cameraPermission === false) {
    return <Text>No hay acceso a la cámara</Text>;
  }

  return (
    <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>

      <Text>Permiso de cámara concedido</Text>

      {location && (
        <>
          <Text>Latitud: {location.latitude}</Text>
          <Text>Longitud: {location.longitude}</Text>
        </>
      )}

    </View>
  );
}