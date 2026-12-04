import { StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MateriasScreen() {
  return (
    <SafeAreaView style={s.pantalla} edges={["top", "left", "right"]}>
      <View style={s.contenedor}>
        <Ionicons name="book-outline" size={80} color="#2563EB" />

        <Text style={s.titulo}>Gestión de materias</Text>

        <Text style={s.descripcion}>Próximamente, registro de materias.</Text>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 15,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0F172A",
  },

  descripcion: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
  },
});
