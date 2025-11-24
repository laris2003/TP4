export declare const ESTADO: {
    readonly PENDIENTE: "Pendiente";
    readonly EN_CURSO: "En Curso";
    readonly TERMINADA: "Terminada";
    readonly CANCELADA: "Cancelada";
};
export declare const DIFICULTAD: {
    readonly FACIL: "Fácil";
    readonly MEDIO: "Medio";
    readonly DIFICIL: "Difícil";
};
export type EstadoTarea = typeof ESTADO[keyof typeof ESTADO];
export type DificultadTarea = typeof DIFICULTAD[keyof typeof DIFICULTAD];
/**
 * Interfaz Inmutable para la Tarea
 */
export interface ITarea {
    readonly id: number;
    readonly titulo: string;
    readonly descripcion: string;
    readonly estado: EstadoTarea;
    readonly fechaCreacion: Date;
    readonly ultimaEdicion: Date;
    readonly vencimiento: Date | null;
    readonly dificultad: DificultadTarea;
}
export declare const congelar: <T>(obj: T) => Readonly<T>;
/**
 * Fábrica de Tareas. Crea y retorna un objeto ITarea.
 */
export declare const crearModeloTarea: (id: number, titulo: string, descripcion: string, vencimiento?: Date | null, dificultad?: DificultadTarea) => ITarea;
//# sourceMappingURL=datos.d.ts.map