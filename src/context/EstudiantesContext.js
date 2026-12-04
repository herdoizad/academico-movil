import { createContext, useContext, useState } from "react";

const Context = createContext();

export function EstudiantesProvider({ children }) {
  const [estudiantes, setEstudiantes] = useState([
    {
      id: 1,
      cedula: "1234567890",
      nombres: "Juan",
      apellidos: "Pérez",
      correo: "juan@iti.edu.ec",
      carrera: "Desarrollo de Software",
    },
    {
      id: 2,
      cedula: "0987654321",
      nombres: "María",
      apellidos: "Gómez",
      correo: "maria@iti.edu.ec",
      carrera: "Administración",
    },
    {
      id: 3,
      cedula: "1111111111",
      nombres: "Pedro",
      apellidos: "López",
      correo: "pedro@iti.edu.ec",
      carrera: "Contabilidad",
    },
  ]);

  const siguienteId = estudiantes.length + 1;

  const agregar = (datos) => {
    setEstudiantes([...estudiantes, { id: siguienteId, ...datos }]);
  };

  const actualizar = (id, datos) => {
    setEstudiantes(
      estudiantes.map((estudiante) =>
        estudiante.id === id ? { ...estudiante, ...datos } : estudiante,
      ),
    );
  };

  const eliminar = (id) => {
    setEstudiantes(estudiantes.filter((estudiante) => estudiante.id !== id));
  };

  return (
    <Context.Provider value={{ estudiantes, agregar, actualizar, eliminar }}>
      {children}
    </Context.Provider>
  );
}

export const useEstudiantes = () => useContext(Context);
