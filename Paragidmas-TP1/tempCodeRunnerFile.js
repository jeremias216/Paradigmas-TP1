// Necesitamos readline-sync para entrada por consola                      
const rl = require("readline-sync");

const MAXTAREAS = 100;

class Tarea {
  constructor() {
    this.titulo = "";
    this.descripcion = "";
    this.dificultad = 2;
    this.estado = 1;
    this.fechaDeCreacion = "";
    this.year = 0;
    this.month = 0;
    this.day = 0;
  }
}

const tareas = [];

// -----------------------------
// FUNCIONES EQUIVALENTES A C
// -----------------------------

function pedirTitulo() {
  return rl.question("Ingrese el título de la tarea:\n> ");
}

function pedirDescripcion() {
  return rl.question("Ingrese la descripción (opcional):\n> ");
}

function fechaDeCreacion() {
  const hoy = new Date();
  return `${hoy.getDate()}/${hoy.getMonth() + 1}/${hoy.getFullYear()}`;
}

function mostrarDificultad(n) {
  switch (n) {
    case 1: console.log("        🌕🌑🌑"); break;
    case 2: console.log("        🌕🌕🌑"); break;
    case 3: console.log("        🌕🌕🌕"); break;
    default: console.log("        No especificada");
  }
}

function mostrarEstado(estado, tarea) {
  const hoy = new Date();
  const venc = new Date(tarea.year, tarea.month - 1, tarea.day);

  if (venc < hoy) estado = 5;

  switch (estado) {
    case 1: console.log("Pendiente"); break;
    case 2: console.log("En curso"); break;
    case 3: console.log("Terminada"); break;
    case 4: console.log("Cancelada"); break;
    case 5: console.log("Vencida"); break;
    default: console.log("No especificada");
  }
}

function pedirYear() {
  let year;
  do {
    year = rl.questionInt("Año [YYYY]: ");
  } while (year < 2024);
  return year;
}

function pedirMonth() {
  let m;
  do {
    m = rl.questionInt("Mes (1-12): ");
  } while (m < 1 || m > 12);
  return m;
}

function pedirDay(month, year) {
  let maxDias = 31;

  if (month === 2) {
    const bisiesto = (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
    maxDias = bisiesto ? 29 : 28;
  } else if ([4, 6, 9, 11].includes(month)) {
    maxDias = 30;
  }

  let day;
  do {
    day = rl.questionInt(`Día (1-${maxDias}): `);
  } while (day < 1 || day > maxDias);

  return day;
}

function pedirEstado() {
  let e = rl.questionInt(
    "Estado:\n[1] Pendiente\n[2] En curso\n[3] Terminada\n[4] Cancelada\n> "
  );
  return (e < 1 || e > 4) ? 1 : e;
}

function pedirDificultad() {
  let d = rl.questionInt(
    "Dificultad:\n[1] Fácil\n[2] Intermedia\n[3] Difícil\n> "
  );
  return (d < 1 || d > 3) ? 2 : d;
}

function editarTarea(i) {
  const tarea = tareas[i];

  console.log("\n¿Qué desea editar?");
  console.log("[1] Título");
  console.log("[2] Descripción");
  console.log("[3] Dificultad");
  console.log("[4] Estado");
  console.log("[5] Fecha de vencimiento");
  console.log("[0] Volver");

  const op = rl.questionInt("> ");

  switch (op) {
    case 1: tarea.titulo = pedirTitulo(); break;
    case 2: tarea.descripcion = pedirDescripcion(); break;
    case 3: tarea.dificultad = pedirDificultad(); break;
    case 4: tarea.estado = pedirEstado(); break;
    case 5:
      tarea.year = pedirYear();
      tarea.month = pedirMonth();
      tarea.day = pedirDay(tarea.month, tarea.year);
      break;
    case 0: return;
    default: console.log("Opción no válida");
  }
}

function detalleTarea(tarea, i) {
  console.log(`Título: ${tarea.titulo}`);
  console.log(`Descripción: ${tarea.descripcion}`);
  console.log("Dificultad:");
  mostrarDificultad(tarea.dificultad);
  console.log("Estado:");
  mostrarEstado(tarea.estado, tarea);
  console.log(`Fecha de creación: ${tarea.fechaDeCreacion}`);
  console.log(`Vence: ${tarea.day}/${tarea.month}/${tarea.year}`);

  const op = rl.question("\nPresione E para editar o 0 para volver: ");

  if (op.toLowerCase() === "e") editarTarea(i);
}

function buscarTarea() {
  const titulo = rl.question("Ingrese título a buscar:\n> ");

  const index = tareas.findIndex(t => t.titulo.toLowerCase() === titulo.toLowerCase());

  if (index === -1) return console.log("No se encontró.");

  detalleTarea(tareas[index], index);
}

function listarTareas() {
  console.log("\nTareas:");
  tareas.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));

  const op = rl.questionInt("\nIngrese número para ver detalles (0 para volver): ");

  if (op > 0 && op <= tareas.length) {
    detalleTarea(tareas[op - 1], op - 1);
  }
}

function agregarTarea() {
  if (tareas.length >= MAXTAREAS) return console.log("Límite alcanzado.");

  const t = new Tarea();

  t.titulo = pedirTitulo();
  t.descripcion = pedirDescripcion();
  t.dificultad = pedirDificultad();
  t.estado = pedirEstado();
  t.year = pedirYear();
  t.month = pedirMonth();
  t.day = pedirDay(t.month, t.year);
  t.fechaDeCreacion = fechaDeCreacion();

  tareas.push(t);

  console.log("Tarea agregada correctamente.\n");
}

function cargarPredeterminadas() {
  const base = [
    ["Aprender HTML", "Estudiar etiquetas básicas", 1],
    ["Aprender CSS", "Aprender estilos CSS", 2],
    ["Aprender JS", "Conceptos básicos", 2],
    ["Aprender React", "Estudiar React", 3]
  ];

  base.forEach(t => {
    const nueva = new Tarea();
    nueva.titulo = t[0];
    nueva.descripcion = t[1];
    nueva.dificultad = t[2];
    nueva.estado = 1;
    nueva.year = 2024;
    nueva.month = 1;
    nueva.day = 1;
    nueva.fechaDeCreacion = "01/01/2024";
    tareas.push(nueva);
  });
}

function menu() {
  console.log("Seleccione una opción:");
  console.log("[1] Listar tareas");
  console.log("[2] Buscar tarea");
  console.log("[3] Agregar tarea");
  console.log("[4] Salir");
}

// -----------------------------
// PROGRAMA PRINCIPAL
// -----------------------------

cargarPredeterminadas();

let opcion = "";

do {
  menu();
  opcion = rl.question("> ");

  switch (opcion) {
    case "1": listarTareas(); break;
    case "2": buscarTarea(); break;
    case "3": agregarTarea(); break;
    case "4": console.log("Saliendo..."); break;
    default: console.log("Opción no válida.");
  }

} while (opcion !== "4");
