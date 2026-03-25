import { Camera } from "expo-camera";
import { useEffect, useState } from "react";

export default function useCamera() {

  const [hasPermission, setHasPermission] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  return hasPermission;
}