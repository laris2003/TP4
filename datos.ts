// datos.ts
// ==========================================
// TIPOS DE DATOS E INTERFACES (MODELO INMUTABLE)
// ==========================================

export const ESTADO = {
    PENDIENTE: "Pendiente",
    EN_CURSO: "En Curso",
    TERMINADA: "Terminada",
    CANCELADA: "Cancelada"
} as const;

export const DIFICULTAD = {
    FACIL: "Fácil",
    MEDIO: "Medio",
    DIFICIL: "Difícil"
} as const;

// Tipos inferidos para mayor seguridad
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

// Función auxiliar para congelar objetos
export const congelar = <T>(obj: T): Readonly<T> => Object.freeze(obj);

/**
 * Fábrica de Tareas. Crea y retorna un objeto ITarea.
 */
export const crearModeloTarea = (
    id: number,
    titulo: string,
    descripcion: string,
    vencimiento: Date | null = null,
    dificultad: DificultadTarea = DIFICULTAD.FACIL
): ITarea => {
    const fechaActual = new Date();
    
    return congelar<ITarea>({
        id: id,
        titulo: titulo,
        descripcion: descripcion,
        estado: ESTADO.PENDIENTE,
        fechaCreacion: fechaActual,
        ultimaEdicion: fechaActual,
        vencimiento: vencimiento,
        dificultad: dificultad
    });
};