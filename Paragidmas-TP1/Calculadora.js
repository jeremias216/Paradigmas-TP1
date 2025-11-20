const rl = require("readline-sync");

function pedirNumero(mensaje) {
  return rl.questionFloat(mensaje);
}

function pedirOperacion() {
  let op = "";
  do {
    op = rl.question("Ingrese operación (+, -, *, /): ");
  } while (!["+","-","*","/"].includes(op));

  return op;
}


function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    console.log("Error: No se puede dividir por cero.");
    return NaN;
  }
  return a / b;
}


function calcular() {
  console.log("CALCULADORA BÁSICA");

  const num1 = pedirNumero("Ingrese el primer número: ");
  const operacion = pedirOperacion();
  const num2 = pedirNumero("Ingrese el segundo número: ");

  let resultado;

  switch (operacion) {
    case "+": resultado = sumar(num1, num2); break;
    case "-": resultado = restar(num1, num2); break;
    case "*": resultado = multiplicar(num1, num2); break;
    case "/": resultado = dividir(num1, num2); break;
    default:
      console.log("Operación inválida.");
      return;
  }

  console.log(`\nResultado: ${num1} ${operacion} ${num2} = ${resultado}`);
}

calcular();
