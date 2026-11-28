import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { beforeEach, expect, test, vi } from "vitest";
import DetalleProducto from "./DetalleProducto";
import { buscarProducto } from "../../api/productoApi";

// se reemplaza la llamada al backend por datos falsos
vi.mock("../../api/productoApi");

const productoFalso = {
  codigo_producto: 1,
  categoria: { id_categoria: 1, nombre_categoria: "Juegos de Mesa" },
  nombre_producto: "Catan",
  descripcion_producto: "Juego de estrategia",
  precio_producto: 29000,
  porcentaje_producto: 30,
  stock_producto: 3,
  imagen_producto: "/img/catan.jpg",
};

beforeEach(() => {
  localStorage.clear();
  buscarProducto.mockResolvedValue(productoFalso);
});

// DetalleProducto lee el codigo desde la URL se renderiza dentro de una ruta
function renderizarDetalle(codigo) {
  render(
    <MemoryRouter initialEntries={[`/productos/${codigo}`]}>
      <Routes>
        <Route path="/productos/:codigo" element={<DetalleProducto />} />
      </Routes>
    </MemoryRouter>
  );
}

test("Muestra el nombre del producto cuando el código existe", async () => {
  renderizarDetalle(productoFalso.codigo_producto);

  // el producto llega desde el backend por eso se espera a que cargue
  expect(await screen.findByRole("heading", { name: "Catan" })).toBeInTheDocument();
});