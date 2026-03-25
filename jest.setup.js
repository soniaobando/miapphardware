import 'react-native-gesture-handler/jestSetup';

// Mock básico de expo
jest.mock('expo', () => ({
  ...jest.requireActual('expo'),
}));