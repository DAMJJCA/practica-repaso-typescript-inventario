import { producto } from "../data/info";
export function getpr(id: number|undefined): Promise<string> {
    console.log("----------------------------------");
    console.log("..........Buscando producto...........");
    console.log("----------------------------------");

    const promesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            const productos = producto.find(p => p.id === id)?.nombre;
            if (productos) {
                resolve(productos);
            } else {
                reject(`País con ID ${id} no encontrado.`);
            }
        }, 800);
    });

    return promesa as Promise<string>;
}