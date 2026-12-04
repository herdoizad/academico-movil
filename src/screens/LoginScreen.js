import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

import ModalMensaje from "../components/ModalMensaje";
import s from "../styles/LoginStyles";

export default function LoginScreen({ entrar }) {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [mostrarClave, setMostrarClave] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  function ingresar() {
    if (!usuario.trim() || !clave.trim()) {
      setMensaje({
        tipo: "error",
        titulo: "Campos obligatorios",
        texto: "Debe ingresar el usuario y la contraseña.",
      });
      return;
    }

    if (usuario.trim() === "admin" && clave === "12345") {
      entrar();
    } else {
      setMensaje({
        tipo: "error",
        titulo: "Acceso denegado",
        texto: "Ingrese usuario y contraseña válidos.",
      });
    }
  }

  return (
    <SafeAreaView style={s.pantalla}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={s.contenedor}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Encabezado */}

          <View style={s.encabezado}>
            <View style={s.logo}>
              <Ionicons name="school-outline" size={44} color="#FFFFFF" />
            </View>

            <Text style={s.titulo}>Sistema Académico</Text>

            <Text style={s.subtitulo}>Bienvenido a tu espacio académico</Text>
          </View>

          {/* Tarjeta del formulario */}

          <View style={s.tarjeta}>
            <Text style={s.tituloFormulario}>Iniciar sesión</Text>

            <Text style={s.descripcion}>Ingresa tus credenciales para continuar.</Text>

            {/* Campo usuario */}

            <Text style={s.etiqueta}>Usuario</Text>

            <View style={s.contenedorCampo}>
              <Ionicons name="person-outline" size={22} color="#64748B" />

              <TextInput
                style={s.campo}
                value={usuario}
                onChangeText={setUsuario}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="Ingresa tu usuario"
                placeholderTextColor="#94A3B8"
              />
            </View>

            {/* Campo contraseña */}

            <Text style={s.etiqueta}>Contraseña</Text>

            <View style={s.contenedorCampo}>
              <Ionicons name="lock-closed-outline" size={22} color="#64748B" />

              <TextInput
                style={s.campo}
                value={clave}
                onChangeText={setClave}
                secureTextEntry={!mostrarClave}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="Ingresa tu contraseña"
                placeholderTextColor="#94A3B8"
                returnKeyType="go"
                onSubmitEditing={ingresar}
              />

              <TouchableOpacity
                onPress={() => setMostrarClave(!mostrarClave)}
                accessibilityRole="button"
                accessibilityLabel={mostrarClave ? "Ocultar contraseña" : "Mostrar contraseña"}
                hitSlop={10}
              >
                <Ionicons
                  name={mostrarClave ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#64748B"
                />
              </TouchableOpacity>
            </View>

            {/* Botón iniciar sesión */}

            <TouchableOpacity style={s.boton} onPress={ingresar} activeOpacity={0.8}>
              <Text style={s.textoBoton}>Iniciar sesión</Text>

              <Ionicons name="arrow-forward-outline" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Pie de página */}

          <View style={s.pie}>
            <Text style={s.textoPie}>Sistema de Gestión Académica</Text>

            <Text style={s.version}>Versión 1.0.0</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <ModalMensaje mensaje={mensaje} onClose={() => setMensaje(null)} />
    </SafeAreaView>
  );
}
