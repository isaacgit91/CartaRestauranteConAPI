import React, { useState } from "react";
import Producto from "./Producto";
import "./Carta.css";

function Carta({ categoria, imagen, productos, onEditar, onBorrar, onActualizarProductos, indexCategoria }) {
  const [listaProductos, setListaProductos] = useState(productos);

  // Añadir producto
  const agregarProducto = () => {
    const nombre = prompt("Nombre del nuevo producto:");
    const precio = parseFloat(prompt("Precio:"));
    if (nombre && !isNaN(precio)) {
      const producto = { nombre, precio };
      const nuevos = [...listaProductos, producto];
      setListaProductos(nuevos);

      // 🔹 Llamamos al padre con el índice de categoría correcto
      onActualizarProductos(indexCategoria, null, "agregar", producto);
    }
  };

  // Editar producto
  const editarProducto = (index) => {
    const prod = listaProductos[index];
    const nuevoNombre = prompt("Nuevo nombre:", prod.nombre);
    const nuevoPrecio = parseFloat(prompt("Nuevo precio:", prod.precio));
    if (nuevoNombre && !isNaN(nuevoPrecio)) {
      const producto = { nombre: nuevoNombre, precio: nuevoPrecio };
      const nuevos = [...listaProductos];
      nuevos[index] = producto;
      setListaProductos(nuevos);

      // 🔹 Pasamos el id del producto al actualizar
      onActualizarProductos(indexCategoria, null, "editar", producto, prod.id);
    }
  };

  // Borrar producto
  const borrarProducto = (index) => {
    const prod = listaProductos[index];
    const confirmar = confirm("¿Seguro que deseas borrar este producto?");
    if (confirmar) {
      const nuevos = listaProductos.filter((_, i) => i !== index);
      setListaProductos(nuevos);

      // 🔹 Avisamos al padre que se borre en la API
      onActualizarProductos(indexCategoria, null, "borrar", null, prod.id);
    }
  };

  return (
    <div className="carta">
      <h2 className="categoria">{categoria}</h2>
      <img src={imagen} alt={categoria} className="categoria-img" />

      <div style={{ textAlign: "center", marginBottom: "10px" }}>
        <button onClick={onEditar}>Editar categoría</button>
        <button onClick={onBorrar}>Borrar categoría</button>
      </div>

      {listaProductos.map((prod, i) => (
        <div key={i}>
          <Producto nombre={prod.nombre} precio={prod.precio} />
          <div style={{ textAlign: "right", marginBottom: "5px" }}>
            <button onClick={() => editarProducto(i)}>Editar producto</button>
            <button onClick={() => borrarProducto(i)}>Borrar producto</button>
          </div>
        </div>
      ))}

      <div style={{ textAlign: "center" }}>
        <button onClick={agregarProducto}>Añadir producto</button>
      </div>
    </div>
  );
}

export default Carta;
