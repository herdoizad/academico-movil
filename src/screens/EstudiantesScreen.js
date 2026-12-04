import { useState } from "react";
import { FlatList, StatusBar, Text, TextInput, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import ModalMensaje from "../components/ModalMensaje";
import { useEstudiantes } from "../context/EstudiantesContext";
import s from "../styles/EstudiantesStyles";

export default function EstudiantesScreen({ navigation, salir }) {
  const insets = useSafeAreaInsets();

  const { estudiantes, eliminar } = useEstudiantes();

  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState(null);

  // Filtrar estudiantes

  const filtrados = estudiantes.filter((e) =>
    `${e.nombres} ${e.apellidos} ${e.cedula} ${e.correo} ${e.carrera ?? ""}`
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase()),
  );

  // Confirmar eliminación

  function confirmar(e) {
    setMensaje({
      tipo: "confirmacion",
      titulo: "Eliminar estudiante",
      texto: `¿Desea eliminar a ${e.nombres} ${e.apellidos}?`,
      accion: () => {
        eliminar(e.id);

        setMensaje({
          tipo: "exito",
          titulo: "Registro eliminado",
          texto: "El estudiante fue eliminado correctamente.",
        });
      },
    });
  }

  // Confirmar cierre de sesión

  function cerrarSesion() {
    setMensaje({
      tipo: "confirmacion",
      titulo: "Cerrar sesión",
      texto: "¿Está seguro de cerrar la sesión?",
      accion: salir,
    });
  }

  // Renderizar cada estudiante

  function renderEstudiante({ item }) {
    return (
      <View style={s.tarjeta}>
        <View style={s.filaEstudiante}>
          {/* Avatar */}

          <View style={s.avatar}>
            <Text style={s.iniciales}>
              {item.nombres.charAt(0).toUpperCase()}
              {item.apellidos.charAt(0).toUpperCase()}
            </Text>
          </View>

          {/* Información del estudiante */}

          <View style={s.informacion}>
            {/* Nombres y apellidos */}

            <Text style={s.nombre}>
              {item.nombres} {item.apellidos}
            </Text>

            {/* Cédula */}

            <View style={s.filaDato}>
              <Ionicons name="card-outline" size={16} color="#64748B" />

              <Text style={s.dato}>{item.cedula}</Text>
            </View>

            {/* Correo electrónico */}

            <View style={s.filaDato}>
              <Ionicons name="mail-outline" size={16} color="#64748B" />

              <Text style={s.dato}>{item.correo}</Text>
            </View>

            {/* Carrera */}

            <View style={s.filaDato}>
              <Ionicons name="school-outline" size={16} color="#2563EB" />

              <Text style={s.datoCarrera}>{item.carrera || "Sin carrera asignada"}</Text>
            </View>
          </View>

          {/* Fin de información del estudiante */}
        </View>

        <View style={s.separador} />

        {/* Botones de acción */}

        <View style={s.acciones}>
          <TouchableOpacity
            style={s.botonEditar}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("Formulario", {
                id: item.id,
              })
            }
          >
            <Ionicons name="create-outline" size={18} color="#2563EB" />

            <Text style={s.textoEditar}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={s.botonEliminar}
            activeOpacity={0.7}
            onPress={() => confirmar(item)}
          >
            <Ionicons name="trash-outline" size={18} color="#DC2626" />

            <Text style={s.textoEliminar}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        s.pantalla,
        {
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />

      {/* Encabezado personalizado */}

      <View style={s.encabezado}>
        <View style={s.logo}>
          <Ionicons name="school-outline" size={30} color="#FFFFFF" />
        </View>

        <View style={s.titulos}>
          <Text style={s.subtitulo}>Sistema Académico</Text>

          <Text style={s.titulo}>Estudiantes</Text>
        </View>

        <TouchableOpacity
          style={s.botonSalir}
          onPress={cerrarSesion}
          accessibilityLabel="Cerrar sesión"
        >
          <Ionicons name="log-out-outline" size={25} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <SafeAreaView style={s.contenido} edges={["bottom"]}>
        {/* Buscador */}

        <View style={s.buscador}>
          <Ionicons name="search-outline" size={23} color="#64748B" />

          <TextInput
            style={s.campoBusqueda}
            placeholder="Buscar estudiante o carrera..."
            placeholderTextColor="#94A3B8"
            value={busqueda}
            onChangeText={setBusqueda}
            autoCorrect={false}
            autoCapitalize="none"
          />

          {busqueda.length > 0 && (
            <TouchableOpacity onPress={() => setBusqueda("")} accessibilityLabel="Limpiar búsqueda">
              <Ionicons name="close-circle" size={22} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* Resumen de estudiantes */}

        <View style={s.resumen}>
          <View style={s.iconoResumen}>
            <Ionicons name="people-outline" size={28} color="#FFFFFF" />
          </View>

          <View style={s.infoResumen}>
            <Text style={s.etiquetaResumen}>Total de estudiantes</Text>

            <Text style={s.total}>{estudiantes.length}</Text>
          </View>
        </View>

        {/* Encabezado del listado */}

        <View style={s.encabezadoLista}>
          <Text style={s.tituloLista}>Estudiantes registrados</Text>

          <Text style={s.resultados}>{filtrados.length} resultados</Text>
        </View>

        {/* Listado de estudiantes */}

        <FlatList
          style={s.lista}
          data={filtrados}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderEstudiante}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={s.contenedorLista}
          ListEmptyComponent={
            <View style={s.vacio}>
              <Ionicons name="people-outline" size={65} color="#CBD5E1" />

              <Text style={s.tituloVacio}>No hay estudiantes</Text>

              <Text style={s.textoVacio}>
                {busqueda
                  ? "No se encontraron coincidencias."
                  : "Agrega un estudiante para comenzar."}
              </Text>
            </View>
          }
        />

        {/* Botón flotante */}

        <View style={s.contenedorFlotante}>
          <TouchableOpacity
            style={s.botonFlotante}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Formulario")}
          >
            <Ionicons name="add-outline" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Ventana modal */}

      <ModalMensaje mensaje={mensaje} onClose={() => setMensaje(null)} />
    </View>
  );
}
