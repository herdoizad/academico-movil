import { StyleSheet } from "react-native";

export default StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#2563EB",
  },

  // Encabezado

  encabezado: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 14,
  },

  botonRegresar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },

  titulos: {
    flex: 1,
  },

  subtitulo: {
    fontSize: 12,
    color: "#DBEAFE",
    marginBottom: 4,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  // Contenido principal

  contenido: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  contenedor: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },

  // Presentación del estudiante

  presentacion: {
    alignItems: "center",
    marginBottom: 24,
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  iniciales: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
  },

  tituloPresentacion: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
  },

  descripcion: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 6,
    textAlign: "center",
    lineHeight: 20,
  },

  // Tarjeta de información personal

  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 24,

    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  encabezadoTarjeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  tituloTarjeta: {
    flex: 1,
    fontSize: 17,
    fontWeight: "bold",
    color: "#0F172A",
  },

  separador: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 18,
  },

  // Campos del formulario

  etiqueta: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },

  requerido: {
    color: "#DC2626",
    fontWeight: "bold",
  },

  contenedorCampo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 54,
    marginBottom: 18,
    gap: 10,
  },

  campo: {
    flex: 1,
    fontSize: 15,
    color: "#0F172A",
    paddingVertical: 12,
  },

  nota: {
    fontSize: 12,
    color: "#64748B",
    lineHeight: 18,
  },

  // Botón guardar

  botonGuardar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    minHeight: 56,
    borderRadius: 12,
    gap: 10,
    marginBottom: 12,

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  textoGuardar: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  // Botón cancelar

  botonCancelar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    minHeight: 54,
    gap: 8,
  },

  textoCancelar: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748B",
  },

  contenedorPicker: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 54,
    gap: 6,
  },

  picker: {
    flex: 1,
    color: "#0F172A",
  },
});
