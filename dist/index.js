// index.ts
// ==========================================
// MÓDULO PRINCIPAL (ACCIONES E I/O)
// ==========================================
import { ESTADO, DIFICULTAD, crearModeloTarea } from './datos.js';
import { agregarTarea, editarTarea, filtrarPorEstado, ordenarPorFecha } from './logica.js';
import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });
let nextId = 1;
// ==========================================
// FUNCIONES IMPURAS (I/O)
// ==========================================
const mostrarResultados = (titulo, tareas) => {
    console.log(`\n========================================`);
    console.log(`=== ${titulo} ===`);
    console.log(`========================================`);
    if (tareas.length === 0) {
        console.log("--- La lista está vacía ---");
        return;
    }
    const vistaPrevia = tareas.map(t => ({
        ID: t.id,
        Título: t.titulo,
        Estado: t.estado,
        Dificultad: t.dificultad,
        Creada: t.fechaCreacion.toLocaleTimeString(),
        Vencimiento: t.vencimiento ? t.vencimiento.toLocaleDateString() : 'N/A'
    }));
    console.table(vistaPrevia);
};
const mostrarMenu = () => {
    console.log(`\n--- Menú de Tareas ---`);
    console.log(`1. Agregar nueva tarea`);
    console.log(`2. Editar estado de tarea`);
    console.log(`3. Mostrar tareas por estado (Filtro)`);
    console.log(`4. Demostrar Ordenación Pura`);
    console.log(`0. Salir`);
    return prompt('Seleccione una opción: ');
};
const crearTareaInteractiva = (listaActual) => {
    console.log('\n---  Creación de Nueva Tarea ---');
    const titulo = prompt('Ingrese el título: ');
    const descripcion = prompt('Ingrese la descripción (opcional): ');
    const dificultadInput = prompt('Dificultad (Fácil, Medio, Difícil): ');
    const dificultadMapeada = (dificultadInput.charAt(0).toUpperCase() + dificultadInput.slice(1));
    const nuevaTarea = crearModeloTarea(nextId++, titulo, descripcion, null, Object.values(DIFICULTAD).includes(dificultadMapeada) ? dificultadMapeada : DIFICULTAD.FACIL);
    console.log(`\n Tarea ${nextId - 1} creada como '${nuevaTarea.titulo}'.`);
    return agregarTarea(listaActual, nuevaTarea);
};
const editarTareaInteractiva = (listaActual) => {
    console.log('\n---  Edición de Tarea ---');
    mostrarResultados("Tareas Actuales", listaActual);
    const idInput = prompt('Ingrese el ID de la tarea a editar: ');
    const id = parseInt(idInput, 10);
    const estadoInput = prompt('Nuevo estado (Pendiente, En Curso, Terminada, Cancelada): ');
    const estadoMapeado = (estadoInput.charAt(0).toUpperCase() + estadoInput.slice(1));
    if (Object.values(ESTADO).includes(estadoMapeado) && !isNaN(id)) {
        console.log(`\n Tarea ${id} actualizada.`);
        return editarTarea(listaActual, id, { estado: estadoMapeado });
    }
    else {
        console.log('\nError: ID o Estado no válido.');
        return listaActual;
    }
};
const demostrarFiltro = (listaActual) => {
    console.log('\n--- 🔍 Demostración de Filtro (Puro) ---');
    const estadoFiltroInput = prompt(`Estado a filtrar (${Object.values(ESTADO).join(', ')}): `);
    const estadoFiltroMapeado = (estadoFiltroInput.charAt(0).toUpperCase() + estadoFiltroInput.slice(1));
    if (Object.values(ESTADO).includes(estadoFiltroMapeado)) {
        const filtradas = filtrarPorEstado(listaActual, estadoFiltroMapeado);
        mostrarResultados(`Tareas con Estado: ${estadoFiltroMapeado}`, filtradas);
    }
    else {
        console.log('\nError: Estado de filtro no válido.');
    }
};
const demostrarOrdenacion = (listaActual) => {
    console.log('\n--- Demostración de Ordenación Pura ---');
    // 1. Más recientes primero (descendente)
    const ordenadasRecientes = ordenarPorFecha(listaActual, false);
    mostrarResultados("Tareas Ordenadas por Creación (Más Recientes)", ordenadasRecientes);
    // 2. Más antiguas primero (ascendente)
    const ordenadasAntiguas = ordenarPorFecha(listaActual, true);
    mostrarResultados("Tareas Ordenadas por Creación (Más Antiguas)", ordenadasAntiguas);
};
// ==========================================
// EJECUCIÓN PRINCIPAL (CICLO IMPURO)
// ==========================================
const main = () => {
    console.log("Iniciando Sistema de Tareas Funcional ");
    let lista = []; // Estado inicial (vacío)
    // Ciclo de Interacción (I/O Impuro)
    while (true) {
        mostrarResultados("ESTADO ACTUAL DE LA LISTA", lista);
        const opcion = mostrarMenu();
        switch (opcion) {
            case '1':
                // I/O llama a la lógica pura
                lista = crearTareaInteractiva(lista);
                break;
            case '2':
                if (lista.length === 0) {
                    console.log(" No hay tareas para editar. Agregue una primero.");
                    break;
                }
                // I/O llama a la lógica pura
                lista = editarTareaInteractiva(lista);
                break;
            case '3':
                demostrarFiltro(lista);
                break;
            case '4':
                if (lista.length < 2) {
                    console.log(" Necesita al menos 2 tareas para demostrar la ordenación.");
                    break;
                }
                demostrarOrdenacion(lista);
                break;
            case '0':
                console.log("Saliendo del sistema. ¡Adiós!");
                return; // Sale de la función main() y termina el programa
            default:
                console.log(" Opción no válida. Intente de nuevo.");
        }
    }
};
main();
//# sourceMappingURL=index.js.map