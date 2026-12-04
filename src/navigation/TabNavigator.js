import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import EstudiantesScreen from "../screens/EstudiantesScreen";
import MateriasScreen from "../screens/MateriasScreen";

import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function TabNavigator({ salir }) {
  return (
    <Tab.Navigator
      initialRouteName="Estudiantes"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#94A3B8",

        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E2E8F0",
          paddingTop: 5,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {/* Módulo de estuidantes */}
      <Tab.Screen
        name="Estudiantes"
        options={{
          tabBarLabel: "Estudiantes",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "people" : "people-outline"} size={size} color={color} />
          ),
        }}
      >
        {(props) => <EstudiantesScreen {...props} salir={salir} />}
      </Tab.Screen>

      {/* Módulo de materias */}
      <Tab.Screen
        name="Materias"
        options={{
          tabBarLabel: "Materias",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? "book" : "book-outline"} size={size} color={color} />
          ),
        }}
      >
        {(props) => <MateriasScreen {...props} salir={salir} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
