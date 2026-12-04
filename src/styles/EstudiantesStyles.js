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
    gap: 12,
  },

  logo: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },

  titulos: {
    flex: 1,
  },

  subtitulo: {
    fontSize: 12,
    color: "#DBEAFE",
    marginBottom: 3,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  botonSalir: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Contenido principal

  contenido: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  // Buscador

  buscador: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 52,
    gap: 10,
    marginBottom: 18,
  },

  campoBusqueda: {
    flex: 1,
    fontSize: 15,
    color: "#0F172A",
    paddingVertical: 12,
  },

  // Tarjeta de resumen

  resumen: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
    padding: 16,
    borderRadius: 16,
    gap: 14,
    marginBottom: 24,
  },

  iconoResumen: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },

  infoResumen: {
    flex: 1,
  },

  etiquetaResumen: {
    fontSize: 13,
    color: "#1E40AF",
    fontWeight: "500",
  },

  total: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1E40AF",
    marginTop: 2,
  },

  // Listado

  encabezadoLista: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 14,
  },

  tituloLista: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: "#334155",
  },

  resultados: {
    fontSize: 12,
    color: "#64748B",
  },

  lista: {
    flex: 1,
  },

  contenedorLista: {
    flexGrow: 1,
    paddingBottom: 100,
  },

  // Tarjeta del estudiante

  tarjeta: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",

    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  filaEstudiante: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },

  iniciales: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
  },

  informacion: {
    flex: 1,
    gap: 5,
  },

  nombre: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 3,
  },

  filaDato: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  dato: {
    flex: 1,
    fontSize: 13,
    color: "#64748B",
  },

  separador: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 14,
  },

  // Botones de acción

  acciones: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },

  botonEditar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },

  textoEditar: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "600",
  },

  botonEliminar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },

  textoEliminar: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
  },

  // Listado vacío

  vacio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 10,
  },

  tituloVacio: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#475569",
  },

  textoVacio: {
    fontSize: 14,
    color: "#94A3B8",
    textAlign: "center",
  },

  // Botón flotante

  contenedorFlotante: {
    position: "absolute",
    right: 20,
    bottom: 0,
    paddingBottom: 20,
  },

  botonFlotante: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563EB",
    paddingHorizontal: 22,
    minHeight: 56,
    borderRadius: 28,
    gap: 8,

    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  textoFlotante: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  datoCarrera: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
  },
});
