import { useState } from "react";

import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { SafeAreaView } from "react-native-safe-area-context";

import ModalMensaje from "../components/ModalMensaje";
import { useEstudiantes } from "../context/EstudiantesContext";
import { CARRERAS } from "../data/Carreras";
import s from "../styles/FormularioStyles";

export default function FormularioScreen({ navigation, route }) {
  const { estudiantes, agregar, actualizar } = useEstudiantes();

  // Recuperar el identificador enviado por navegación

  const id = route.params?.id;
  const esEdicion = id != null;

  const estudiante = estudiantes.find((e) => e.id === id);

  // Estados del formulario

  const [cedula, setCedula] = useState(estudiante?.cedula ?? "");
  const [nombres, setNombres] = useState(estudiante?.nombres ?? "");
  const [apellidos, setApellidos] = useState(estudiante?.apellidos ?? "");
  const [correo, setCorreo] = useState(estudiante?.correo ?? "");
  const [carrera, setCarrera] = useState(estudiante?.carrera ?? "");

  const [mensaje, setMensaje] = useState(null);

  // Mostrar mensajes de error

  function mostrarError(texto) {
    setMensaje({
      tipo: "error",
      titulo: "Error de validación",
      texto: texto,
    });
  }

  // Validar los campos del formulario

  function validar() {
    if (!cedula.trim() || !nombres.trim() || !apellidos.trim() || !correo.trim()) {
      mostrarError("Debe completar todos los campos obligatorios.");
      return false;
    }

    // Validar la cédula

    if (!/^\d{10}$/.test(cedula.trim())) {
      mostrarError("La cédula debe contener exactamente 10 dígitos.");
      return false;
    }

    // Validar el correo electrónico

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoValido.test(correo.trim())) {
      mostrarError("Ingrese un correo electrónico válido.");
      return false;
    }

    // Validar la carrera

    if (!CARRERAS.includes(carrera)) {
      mostrarError("Debe seleccionar una carrera válida.");
      return false;
    }

    // Validar que la cédula no esté registrada

    const duplicado = estudiantes.some((e) => e.cedula === cedula.trim() && e.id !== id);

    if (duplicado) {
      mostrarError("Ya existe un estudiante con esa cédula.");
      return false;
    }

    return true;
  }

  // Guardar o actualizar el estudiante

  function guardar() {
    Keyboard.dismiss();

    if (esEdicion && !estudiante) {
      mostrarError("El estudiante seleccionado ya no existe.");
      return;
    }

    if (!validar()) return;

    const datos = {
      cedula: cedula.trim(),
      nombres: nombres.trim(),
      apellidos: apellidos.trim(),
      correo: correo.trim(),
      carrera: carrera,
    };

    if (esEdicion) {
      actualizar(id, datos);
    } else {
      agregar(datos);
    }

    setMensaje({
      tipo: "exito",
      titulo: "Operación exitosa",
      texto: esEdicion
        ? "El estudiante fue actualizado correctamente."
        : "El estudiante fue registrado correctamente.",
    });
  }

  // Cancelar la operación

  function cancelar() {
    Keyboard.dismiss();

    setMensaje({
      tipo: "confirmacion",
      titulo: "Cancelar operación",
      texto: "¿Desea salir del formulario sin guardar los cambios?",
      accion: () => navigation.goBack(),
    });
  }

  // Cerrar la ventana modal

  function cerrarMensaje() {
    const operacionExitosa = mensaje?.tipo === "exito";

    setMensaje(null);

    if (operacionExitosa) {
      navigation.goBack();
    }
  }

  return (
    <SafeAreaView style={s.pantalla} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#2563EB" />

      {/* Encabezado personalizado */}

      <View style={s.encabezado}>
        <TouchableOpacity style={s.botonRegresar} onPress={cancelar} accessibilityLabel="Regresar">
          <Ionicons name="arrow-back-outline" size={25} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={s.titulos}>
          <Text style={s.subtitulo}>Sistema Académico</Text>

          <Text style={s.titulo}>{esEdicion ? "Editar estudiante" : "Nuevo estudiante"}</Text>
        </View>
      </View>

      <SafeAreaView style={s.contenido} edges={["bottom"]}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            contentContainerStyle={s.contenedor}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Avatar del estudiante */}

            <View style={s.presentacion}>
              <View style={s.avatar}>
                {esEdicion ? (
                  <Text style={s.iniciales}>
                    {nombres.charAt(0).toUpperCase()}
                    {apellidos.charAt(0).toUpperCase()}
                  </Text>
                ) : (
                  <Ionicons name="person-add-outline" size={40} color="#2563EB" />
                )}
              </View>

              <Text style={s.tituloPresentacion}>
                {esEdicion ? "Actualizar información" : "Registro de estudiante"}
              </Text>

              <Text style={s.descripcion}>
                Completa los datos personales y académicos del estudiante.
              </Text>
            </View>

            {/* Información personal */}

            <View style={s.tarjeta}>
              <View style={s.encabezadoTarjeta}>
                <Ionicons name="clipboard-outline" size={24} color="#2563EB" />

                <Text style={s.tituloTarjeta}>Información personal</Text>
              </View>

              <View style={s.separador} />

              {/* Cédula */}

              <Text style={s.etiqueta}>
                Cédula <Text style={s.requerido}>*</Text>
              </Text>

              <View style={s.contenedorCampo}>
                <Ionicons name="card-outline" size={22} color="#64748B" />

                <TextInput
                  style={s.campo}
                  value={cedula}
                  onChangeText={setCedula}
                  keyboardType="number-pad"
                  maxLength={10}
                  placeholder="Número de identificación"
                  placeholderTextColor="#94A3B8"
                />
              </View>

              {/* Nombres */}

              <Text style={s.etiqueta}>
                Nombres <Text style={s.requerido}>*</Text>
              </Text>

              <View style={s.contenedorCampo}>
                <Ionicons name="person-outline" size={22} color="#64748B" />

                <TextInput
                  style={s.campo}
                  value={nombres}
                  onChangeText={setNombres}
                  autoCapitalize="words"
                  placeholder="Ingrese los nombres"
                  placeholderTextColor="#94A3B8"
                />
              </View>

              {/* Apellidos */}

              <Text style={s.etiqueta}>
                Apellidos <Text style={s.requerido}>*</Text>
              </Text>

              <View style={s.contenedorCampo}>
                <Ionicons name="people-outline" size={22} color="#64748B" />

                <TextInput
                  style={s.campo}
                  value={apellidos}
                  onChangeText={setApellidos}
                  autoCapitalize="words"
                  placeholder="Ingrese los apellidos"
                  placeholderTextColor="#94A3B8"
                />
              </View>

              {/* Correo electrónico */}

              <Text style={s.etiqueta}>
                Correo electrónico <Text style={s.requerido}>*</Text>
              </Text>

              <View style={s.contenedorCampo}>
                <Ionicons name="mail-outline" size={22} color="#64748B" />

                <TextInput
                  style={s.campo}
                  value={correo}
                  onChangeText={setCorreo}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholder="correo@ejemplo.com"
                  placeholderTextColor="#94A3B8"
                  returnKeyType="done"
                />
              </View>
            </View>

            {/* Información académica */}

            <View style={s.tarjeta}>
              <View style={s.encabezadoTarjeta}>
                <Ionicons name="school-outline" size={24} color="#2563EB" />

                <Text style={s.tituloTarjeta}>Información académica</Text>
              </View>

              <View style={s.separador} />

              {/* Carrera */}

              <Text style={s.etiqueta}>
                Carrera <Text style={s.requerido}>*</Text>
              </Text>

              <View style={s.contenedorPicker}>
                <Ionicons name="school-outline" size={22} color="#64748B" />

                <Picker
                  selectedValue={carrera}
                  onValueChange={(valor) => setCarrera(valor)}
                  style={s.picker}
                  dropdownIconColor="#64748B"
                >
                  <Picker.Item label="Seleccione una carrera" value="" />

                  {CARRERAS.map((item) => (
                    <Picker.Item key={item} label={item} value={item} />
                  ))}
                </Picker>
              </View>

              <Text style={s.nota}>* Todos los campos son obligatorios.</Text>
            </View>

            {/* Botón guardar */}

            <TouchableOpacity style={s.botonGuardar} onPress={guardar} activeOpacity={0.8}>
              <Ionicons name="save-outline" size={23} color="#FFFFFF" />

              <Text style={s.textoGuardar}>
                {esEdicion ? "Actualizar estudiante" : "Guardar estudiante"}
              </Text>
            </TouchableOpacity>

            {/* Botón cancelar */}

            <TouchableOpacity style={s.botonCancelar} onPress={cancelar} activeOpacity={0.8}>
              <Ionicons name="close-outline" size={24} color="#64748B" />

              <Text style={s.textoCancelar}>Cancelar</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {/* Ventana modal */}

      <ModalMensaje mensaje={mensaje} onClose={cerrarMensaje} />
    </SafeAreaView>
  );
}
