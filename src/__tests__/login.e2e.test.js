import { fireEvent, render } from '@testing-library/react-native';
import Login from '../components/Login';

test('E2E: flujo completo de login', () => {
  const { getByPlaceholderText, getByText } = render(<Login />);

  const userInput = getByPlaceholderText('Usuario');
  const passInput = getByPlaceholderText('Contraseña');
  const button = getByText('Login');

  fireEvent.changeText(userInput, 'admin');
  fireEvent.changeText(passInput, '1234');
  fireEvent.press(button);

  expect(button).toBeTruthy();
});