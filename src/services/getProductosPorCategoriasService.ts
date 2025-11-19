import { producto } from "../data/info";
import { productos } from "../domain/entities/producto";

export function getProductosPorCategoria(categoria: string): Promise<productos[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const productosFiltrados = producto.filter(p => p.categoria === categoria);
        resolve(productosFiltrados);
      }, 1000);
    });
  }
  