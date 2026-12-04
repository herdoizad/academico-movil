AppNavigator.js;
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useState } from "react";
import FormularioScreen from "../screens/FormularioScreen";
import LoginScreen from "../screens/LoginScreen";
import TabNavigator from "./TabNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [sesion, setSesion] = useState(false);
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerStyle: { backgroundColor: "#2563eb" }, headerTintColor: "white" }}
      >
        {sesion ? (
          <>
            <Stack.Screen name="Principal" options={{ headerShown: false }}>
              {(props) => <TabNavigator {...props} salir={() => setSesion(false)} />}
            </Stack.Screen>
            <Stack.Screen
              name="Formulario"
              component={FormularioScreen}
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <Stack.Screen name="Login" options={{ headerShown: false }}>
            {(props) => <LoginScreen {...props} entrar={() => setSesion(true)} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
