import { SafeAreaProvider } from "react-native-safe-area-context";
import { EstudiantesProvider } from "./src/context/EstudiantesContext";
import AppNavigator from "./src/navigation/AppNavigator";
export default function App() {
  return (
    <SafeAreaProvider>
      <EstudiantesProvider>
        <AppNavigator />
      </EstudiantesProvider>
    </SafeAreaProvider>
  );
}
