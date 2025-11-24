// datos.ts
// ==========================================
// TIPOS DE DATOS E INTERFACES (MODELO INMUTABLE)
// ==========================================
export const ESTADO = {
    PENDIENTE: "Pendiente",
    EN_CURSO: "En Curso",
    TERMINADA: "Terminada",
    CANCELADA: "Cancelada"
};
export const DIFICULTAD = {
    FACIL: "Fácil",
    MEDIO: "Medio",
    DIFICIL: "Difícil"
};
// Función auxiliar para congelar objetos
export const congelar = (obj) => Object.freeze(obj);
/**
 * Fábrica de Tareas. Crea y retorna un objeto ITarea.
 */
export const crearModeloTarea = (id, titulo, descripcion, vencimiento = null, dificultad = DIFICULTAD.FACIL) => {
    const fechaActual = new Date();
    return congelar({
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
//# sourceMappingURL=datos.js.map