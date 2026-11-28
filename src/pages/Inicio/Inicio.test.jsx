import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import Inicio from "./Inicio";
import { obtenerProductos } from "../../api/productoApi";

// 1. Mock de la API para no depender del backend real
vi.mock("../../api/productoApi", () => ({
  obtenerProductos: vi.fn(),
}));

const productosMock = [
  {
    codigo_producto: 1,
    nombre_producto: "Teclado Mecánico RGB",
    precio_producto: 50000,
    porcentaje_producto: 25,
    stock_producto: 2,
    imagen_producto: "/img/teclado.jpg",
  },
  {
    codigo_producto: 2,
    nombre_producto: "Mouse Gamer",
    precio_producto: 30000,
    porcentaje_producto: 10,
    stock_producto: 5,
    imagen_producto: "/img/mouse.jpg",
  },
];

test("Comprobar que no se pueden agregar productos sin stock suficiente", async () => {
  // Limpiar storage y configurar respuesta simulada de la API
  localStorage.clear();
  obtenerProductos.mockResolvedValue(productosMock);

  // Renderizar vista
  render(
    <MemoryRouter>
      <Inicio />
    </MemoryRouter>
  );

  // 1. Esperar a que carguen los botones de agregar al carrito (findAllByRole es asíncrono)
  const botonesCompra = await screen.findAllByRole("button", {
    name: /añadir al carrito/i,
  });
  const primer_boton = botonesCompra[0];

  // 2. El primer producto mostrado es el de mayor porcentaje_producto (stock_producto: 2)
  const stockMaximo = productosMock[0].stock_producto;

  // 3. Hacer clicks para superar el stock disponible
  for (let i = 0; i <= stockMaximo; i++) {
    fireEvent.click(primer_boton);
  }

  // 4. Verificar que se lanzó la alerta de error
  const alerta = screen.getByRole("alert");
  expect(alerta.textContent).toContain("No puedes agregar más unidades");
  expect(alerta.className).toContain("alert-danger");

  // 5. Verificar que el carrito no guardó más unidades que el stock permitido
  const carrito = JSON.parse(localStorage.getItem("carrito"));
  expect(carrito.length).toBe(stockMaximo);
});