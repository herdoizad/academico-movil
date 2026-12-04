import { StyleSheet } from "react-native";

export default StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    padding: 20,
  },
  centro: {
    flexGrow: 1,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#172554",
  },
  etiqueta: {
    fontWeight: "600",
    marginBottom: 6,
    color: "#334145",
  },
  campo: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 13,
    marginBottom: 16,
    color: "#172554",
  },
  boton: {
    backgroundColor: "#2563eb",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 5,
  },
  textoBoton: {
    color: "#fff",
    fontWeight: "bold",
  },
  tarjeta: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
  },
  fila: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
});
