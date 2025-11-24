import { ITarea, EstadoTarea } from './datos.js';
export type ListaTareas = ReadonlyArray<ITarea>;
/**
 * Agrega una tarea. Retorna una NUEVA ListaTareas.
 */
export declare const agregarTarea: (lista: ListaTareas, nuevaTarea: ITarea) => ListaTareas;
/**
 * Filtra tareas por estado.
 */
export declare const filtrarPorEstado: (lista: ListaTareas, estadoBusqueda: EstadoTarea) => ListaTareas;
export declare const buscarPorTitulo: (lista: ListaTareas, texto: string) => ListaTareas;
export declare const editarTarea: (lista: ListaTareas, idTarea: number, cambios: Partial<ITarea>) => ListaTareas;
/**
 * Ordena tareas por fecha de creación (Pura y Corregida).
 * @param ascendente true para tareas más antiguas primero (Ascendente).
 */
export declare const ordenarPorFecha: (lista: ListaTareas, ascendente?: boolean) => ListaTareas;
export declare const filtrarYOrdenarRecientes: (lista: ListaTareas, estado: EstadoTarea) => ListaTareas;
//# sourceMappingURL=logica.d.ts.map