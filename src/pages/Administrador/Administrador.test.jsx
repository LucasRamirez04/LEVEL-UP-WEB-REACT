import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import Administrador from "./Administrador";
import { obtenerProductos, agregarProducto } from "../../api/productoApi";
import { obtenerCategorias } from "../../api/categoriaApi";
import { listarUsuarios } from "../../api/usuariosApi";
import { obtenerVentas } from "../../api/ventaApi";
import { obtenerDetallesVenta } from "../../api/detalleVentasApi";

// 1. Mocks de las APIs que usa Administrador.jsx
vi.mock("../../api/productoApi", () => ({
  obtenerProductos: vi.fn(),
  agregarProducto: vi.fn(),
  actualizarProducto: vi.fn(),
  eliminarProducto: vi.fn(),
}));

vi.mock("../../api/categoriaApi", () => ({
  obtenerCategorias: vi.fn(),
}));

vi.mock("../../api/usuariosApi", () => ({
  listarUsuarios: vi.fn(),
  crearUsuario: vi.fn(),
  actualizarUsuario: vi.fn(),
  eliminarUsuario: vi.fn(),
}));

vi.mock("../../api/ventaApi", () => ({
  obtenerVentas: vi.fn(),
}));

vi.mock("../../api/detalleVentasApi", () => ({
  obtenerDetallesVenta: vi.fn(),
}));

test("Probar que el formulario vacío no debe enviar un producto a la API", async () => {
  vi.clearAllMocks();

  // Respuestas simuladas para la carga inicial (Promise.all)
  obtenerProductos.mockResolvedValue([]);
  obtenerCategorias.mockResolvedValue([
    { id_categoria: 1, nombre_categoria: "Juegos de Mesa" },
  ]);
  listarUsuarios.mockResolvedValue([]);
  obtenerVentas.mockResolvedValue([]);
  obtenerDetallesVenta.mockResolvedValue([]);

  render(
    <MemoryRouter>
      <Administrador />
    </MemoryRouter>
  );

  // 1. Esperar a que aparezcan los botones "Guardar"
  const botonesGuardar = await screen.findAllByRole("button", { name: /guardar/i });

  // 2. Hacer clic en Guardar del formulario de productos sin llenar ningún campo
  fireEvent.click(botonesGuardar[0]);

  // 3. Verificar que nunca se llamó a la API para crear el producto
  expect(agregarProducto).not.toHaveBeenCalled();
});