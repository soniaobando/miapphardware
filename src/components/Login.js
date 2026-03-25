import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { login } from "../services/authService";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleLogin = () => {
    try {
      const result = login(user, pass);
      setMensaje(result ? "Correcto" : "Incorrecto");
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <View>
      <TextInput placeholder="Usuario" onChangeText={setUser} />
      <TextInput placeholder="Contraseña" onChangeText={setPass} />
      <Button title="Login" onPress={handleLogin} />
      <Text>{mensaje}</Text>
    </View>
  );
}