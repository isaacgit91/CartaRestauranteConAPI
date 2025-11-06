import { useEffect, useState } from "react";
import Header from './componentes/Header/Header';
import Body from './componentes/Body/Body';
import Footer from './componentes/Footer/Footer';
import './componentes/Body/Carta.css';
import './componentes/Body/Body.css';

const API_BASE = "https://jlorenzo.ddns.net/carta_restaurante";
const USUARIO_ID = 4683; // Últimos 4 números de tu DNI

function App() {
  const [carta, setCarta] = useState([]);

  // Cargar categorías y productos desde la API al iniciar
  useEffect(() => {
    cargarCategorias();
  }, []);

  // GET → obtiene todas las categorías y sus productos
  const cargarCategorias = async () => {
    try {
      const res = await fetch(`${API_BASE}/categorias/?usuario_id=${USUARIO_ID}`);
      const data = await res.json();
      const lista = data.data || [];

      // Por cada categoría, obtener sus productos
      const categoriasConProductos = await Promise.all(
        lista.map(async (cat) => {
          const resProd = await fetch(`${API_BASE}/productos/${cat.id}?usuario_id=${USUARIO_ID}`);
          const dataProd = await resProd.json();
          const productos = dataProd.data || [];

          return {
            id: cat.id,
            categoria: cat.nombre,
            imagen: "", // No hay imágenes en la API
            productos: productos.map((p) => ({
              id: p.id,
              nombre: p.nombre,
              precio: parseFloat(p.precio),
            })),
          };
        })
      );

      setCarta(categoriasConProductos);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("No se pudo conectar con la API.");
    }
  };

  // POST → agregar nueva categoría
  const agregarCategoria = async () => {
    const nombre = prompt("Nombre de la nueva categoría:");
    if (nombre) {
      await fetch(`${API_BASE}/categorias/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario_id: USUARIO_ID, nombre }),
      });
      cargarCategorias();
    }
  };

  // PUT → editar nombre de categoría
  const editarCategoria = async (index) => {
    const cat = carta[index];
    const nuevoNombre = prompt("Nuevo nombre:", cat.categoria);
    if (nuevoNombre) {
      await fetch(`${API_BASE}/categorias/${cat.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario_id: USUARIO_ID, nombre: nuevoNombre, orden: 1 }),
      });
      cargarCategorias();
    }
  };

  // DELETE → eliminar categoría (solo si no tiene productos)
  const borrarCategoria = async (index) => {
    const cat = carta[index];
    if (cat.productos.length > 0) {
      alert("Primero borra los productos de esta categoría.");
      return;
    }
    const confirmar = confirm("¿Seguro que quieres borrar esta categoría?");
    if (confirmar) {
      await fetch(`${API_BASE}/categorias/${cat.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario_id: USUARIO_ID }),
      });
      cargarCategorias();
    }
  };

  // POST / PUT / DELETE de productos (según corresponda)
  const actualizarProductos = async (indexCategoria, nuevosProductos, accion, producto, idProd) => {
    const cat = carta[indexCategoria];

    try {
      if (accion === "agregar") {
        await fetch(`${API_BASE}/productos/${cat.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            usuario_id: USUARIO_ID,
            nombre: producto.nombre,
            precio: producto.precio,
            orden: 1,
          }),
        });
      } else if (accion === "editar") {
        await fetch(`${API_BASE}/productos/${idProd}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            usuario_id: USUARIO_ID,
            nombre: producto.nombre,
            precio: producto.precio,
          }),
        });
      } else if (accion === "borrar") {
        await fetch(`${API_BASE}/productos/${idProd}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ usuario_id: USUARIO_ID }),
        });
      }

      cargarCategorias();
    } catch (error) {
      console.error("Error al actualizar producto:", error);
    }
  };

  return (
    <div className="app">
      <div className="carta-container">
        <Header />
        <div style={{ textAlign: "center", margin: "20px" }}>
          <button onClick={agregarCategoria}>Añadir nueva categoría</button>
        </div>
        <Body
          carta={carta}
          editarCategoria={editarCategoria}
          borrarCategoria={borrarCategoria}
          actualizarProductos={actualizarProductos}
        />
        <Footer />
      </div>
    </div>
  );
}

export default App;
