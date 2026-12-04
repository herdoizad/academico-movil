import { StyleSheet } from "react-native";

export default StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  contenedor: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
  },

  encabezado: {
    alignItems: "center",
    marginBottom: 32,
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 26,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
  },

  subtitulo: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    textAlign: "center",
  },

  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",

    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  tituloFormulario: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },

  descripcion: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 21,
    marginBottom: 24,
  },

  etiqueta: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },

  contenedorCampo: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 14,
    minHeight: 56,
    marginBottom: 20,
    gap: 10,
  },

  campo: {
    flex: 1,
    fontSize: 16,
    color: "#0F172A",
    paddingVertical: 12,
  },

  boton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    borderRadius: 12,
    minHeight: 56,
    gap: 12,
    marginTop: 6,

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  textoBoton: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  pie: {
    alignItems: "center",
    marginTop: 32,
  },

  textoPie: {
    fontSize: 13,
    color: "#64748B",
  },

  version: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6,
  },
});
