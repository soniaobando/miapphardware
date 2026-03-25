import * as Location from "expo-location";
import { useEffect, useState } from "react";

export default function useLocation() {

  const [location, setLocation] = useState(null);

  useEffect(() => {
    (async () => {

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === "granted") {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);
      }

    })();
  }, []);

  return location;
}