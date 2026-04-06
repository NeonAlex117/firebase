"use client"
import { useEffect, useState } from 'react'
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db } from '../firebase/firebase.config';

type Item = {
  id: string;
  nombre: string;
  tieneCredito: boolean;
  fechaInscripcion: string;
}

export default function Home() {
  const [nombre, setNombre] = useState('');
  const [tieneCredito, setTieneCredito] = useState(false);
  const [fecha, setFecha] = useState('');
  const [usuarios, setUsuarios] = useState<Item[]>([]);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'usuarios'));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as Item[];
      setUsuarios(data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  }

  const handleAdd = async () => {
    if (!nombre || !fecha) return alert("Llena todos los campos");

    await addDoc(collection(db, 'usuarios'), {
      nombre,
      tieneCredito,
      fechaInscripcion: fecha
    });

    setNombre('');
    setTieneCredito(false);
    setFecha('');
    fetchUsuarios();
  }

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este registro?")) {
      await deleteDoc(doc(db, 'usuarios', id));
      fetchUsuarios();
    }
  }

  const handleEdit = async (user: Item) => {
    const nuevoNombre = prompt("Nuevo nombre:", user.nombre);
    if (nuevoNombre === null) return;

    await updateDoc(doc(db, 'usuarios', user.id), { 
      nombre: nuevoNombre 
    });
    fetchUsuarios();
  }

  return (
    <div className="flex flex-col items-center p-8 gap-6 font-sans text-black min-h-screen bg-white">
      <h1 className="text-2xl font-bold text-black border-b-2 border-red-600 pb-2">
        Banorte: Gestión de Usuarios
      </h1>

      <div className="flex flex-col gap-4 border p-6 rounded-lg bg-gray-50 w-full max-w-md shadow-md">
        <input
          type="text"
          placeholder="Nombre completo del cliente"
          className="border p-2 rounded text-black bg-white"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <div className="flex items-center gap-4">
          <label className="font-medium text-black">¿Tiene crédito?</label>
          <select
            className="border p-2 rounded text-black bg-white"
            value={tieneCredito ? "si" : "no"}
            onChange={(e) => setTieneCredito(e.target.value === "si")}
          >
            <option value="no">No</option>
            <option value="si">Sí</option>
          </select>
        </div>

        <input
          type="date"
          className="border p-2 rounded text-black bg-white"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />

        <button
          className="bg-red-600 text-white p-2 rounded hover:bg-red-700 transition font-semibold"
          onClick={handleAdd}
        >
          Registrar Usuario
        </button>
      </div>

      {usuarios.length > 0 && (
        <div className="w-full max-w-4xl overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full border-collapse border bg-white">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left text-black font-semibold">Nombre del Cliente</th>
                <th className="border p-3 text-center text-black font-semibold">Estado de Crédito</th>
                <th className="border p-3 text-left text-black font-semibold">Fecha de Inicio</th>
                <th className="border p-3 text-center text-black font-semibold">Acciones Administrativas</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="border p-3 text-black">{user.nombre}</td>
                  <td className="border p-3 text-center text-2xl">
                    {user.tieneCredito ? '✅' : '❌'}
                  </td>
                  <td className="border p-3 text-black">{user.fechaInscripcion}</td>
                  <td className="border p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 font-medium"
                        onClick={() => handleEdit(user)}
                      >
                        Editar
                      </button>
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 font-medium"
                        onClick={() => handleDelete(user.id)}
                      >
                        Borrar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {usuarios.length === 0 && (
        <p className="text-gray-600 mt-10 italic">No hay usuarios registrados en el sistema.</p>
      )}
    </div>
  );
}