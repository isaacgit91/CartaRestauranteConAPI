import React from "react";
import Carta from "./Carta";
import "./Body.css";

function Body({ carta, editarCategoria, borrarCategoria, actualizarProductos }) {
  return (
    <div className="body">
      {carta.map((cat, i) => (
        <Carta
          key={i}
          categoria={cat.categoria}
          imagen={cat.imagen}
          productos={cat.productos}
          indexCategoria={i} // 🔹 Pasamos el índice de la categoría
          onEditar={() => editarCategoria(i)}
          onBorrar={() => borrarCategoria(i)}
          onActualizarProductos={(indexCategoria, nuevosProductos, accion, producto, idProd) =>
            actualizarProductos(i, nuevosProductos, accion, producto, idProd)
          }
        />
      ))}
    </div>
  );
}

export default Body;
