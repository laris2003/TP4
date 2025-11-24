// logica.ts
// ==========================================
// MÓDULO DE CÁLCULOS (Lógica Pura)
// ==========================================

// Importación corregida a .js
import { ITarea, ESTADO, EstadoTarea, congelar } from './datos.js';

// Tipo para la lista inmutable
export type ListaTareas = ReadonlyArray<ITarea>; 

/**
 * Agrega una tarea. Retorna una NUEVA ListaTareas.
 */
export const agregarTarea = (lista: ListaTareas, nuevaTarea: ITarea): ListaTareas => {
    return [...lista, nuevaTarea]; 
};

/**
 * Filtra tareas por estado.
 */
export const filtrarPorEstado = (lista: ListaTareas, estadoBusqueda: EstadoTarea): ListaTareas => {
    return lista.filter(tarea => tarea.estado === estadoBusqueda);
};

// ... (Resto de funciones puras idénticas) ...
export const buscarPorTitulo = (lista: ListaTareas, texto: string): ListaTareas => {
    return lista.filter(tarea => 
        tarea.titulo.toLowerCase().includes(texto.toLowerCase())
    );
};

export const editarTarea = (lista: ListaTareas, idTarea: number, cambios: Partial<ITarea>): ListaTareas => {
    return lista.map(tarea => {
        if (tarea.id === idTarea) {
            return congelar<ITarea>({
                ...tarea,
                ...cambios,
                ultimaEdicion: new Date()
            });
        }
        return tarea;
    });
};

/**
 * Ordena tareas por fecha de creación (Pura y Corregida).
 * @param ascendente true para tareas más antiguas primero (Ascendente).
 */
export const ordenarPorFecha = (lista: ListaTareas, ascendente: boolean = false): ListaTareas => {
    // Creamos una copia que es un Array<ITarea> regular, lo que permite sort()
    const listaMutable = [...lista];
    
    // Ordenamos la copia por fecha de creación (descendente por defecto)
    const listaOrdenada = listaMutable.sort((a, b) => 
        b.fechaCreacion.getTime() - a.fechaCreacion.getTime()
    );

    // Si se pide ascendente, invertimos la copia ordenada (operación localmente pura)
    if (ascendente) {
        // slice().reverse() crea un nuevo array invertido sin mutar el array original (lista)
        return listaOrdenada.slice().reverse(); 
    }
    
    // Devolvemos la lista ya ordenada (o la misma si no se invirtió)
    return listaOrdenada;
};

// Bonus: Composición de funciones para una operación compleja
export const filtrarYOrdenarRecientes = (lista: ListaTareas, estado: EstadoTarea): ListaTareas => {
    // Composición: el resultado de filtrarPorEstado es el input de ordenarPorFecha
    return ordenarPorFecha(filtrarPorEstado(lista, estado));
};