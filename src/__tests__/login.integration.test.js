import { fireEvent, render } from "@testing-library/react-native";
import Login from "../components/Login";

test("flujo completo de login correcto", () => {
  const { getByPlaceholderText, getByText } = render(<Login />);

  fireEvent.changeText(getByPlaceholderText("Usuario"), "admin");
  fireEvent.changeText(getByPlaceholderText("Contraseña"), "1234");

  fireEvent.press(getByText("Login"));

  expect(getByText("Correcto")).toBeTruthy();
});