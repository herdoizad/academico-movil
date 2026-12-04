import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import s from "../styles";

export default function ModalMensaje({ mensaje, onClose }) {
  const tipo = mensaje?.tipo || "error";
  const color = tipo === "error" ? "#dc2626" : tipo == "exito" ? "#15803d" : "#2563eb";

  return (
    <Modal visible={!!mensaje} transparent animationType="fade" onRequestClose={onClose}>
      <View style={m.fondo}>
        <View style={m.caja}>
          <Text style={[m.titulo, { color }]}>{mensaje?.titulo}</Text>
          <Text style={m.texto}>{mensaje?.texto}</Text>
          {tipo === "confirmacion" && (
            <TouchableOpacity style={[s.boton, { backgroundColor: "#64748b" }]} onPress={onClose}>
              <Text style={s.textoBoton}>Cancelar</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[s.boton, { backgroundColor: color }]}
            onPress={() => {
              const accion = mensaje?.accion;
              onClose();
              accion?.();
            }}
          >
            <Text style={s.textoBoton}>{tipo === "confirmacion" ? "Confirmar" : "Aceptar"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const m = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: "#0008",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  caja: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 24,
    width: "100%",
    maxWidth: 400,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  texto: {
    fontSize: 16,
    marginBottom: 18,
    color: "#334155",
  },
});
