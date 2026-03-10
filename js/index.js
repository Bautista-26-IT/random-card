/*alert("hola mundo")

let saludo = "hola"
let edad1 = 37
let esActivo = false
let frutas = ['manzana', 'pera']

let num1 = 10
let num2 = 5
let result = num1 + num2

let peloLargo = prompt("¿Tienes el pelo largo?");
let edad = prompt("¿Cuál es tu edad?");

let aprobado = peloLargo === "si" && edad >=18;

if (peloLargo == "si" && edad >=18) {
 alert('Calificas al casting')
}else {
  alert('No calificas')
}


console.log(saludo)
console.log(edad)
console.log(false)
console.log(frutas)
console.log(result)  */

let nombre = prompt('indique su nombre');
let apellido = prompt('indique su apellido');
let edad = prompt('indique su edad');

alert('Bienvenido a nuestra página' + nombre + '' + apellido);

let texto = prompt('ingresa un texto');
alert(texto.length);


let plato = prompt("¿Cuál es tu plato favorito? (pizza/lasagna/pasta").toLocaleLowerCase()

switch (plato) {
  case "pizza":
    alert("pizza servida en 40 min")
    break;
  case "lasagna":
    alert("lasagna servida en 20 min")
    break;
  case "pasta servida en 30 min":
    break;

  default:
    alert("no esta en el menú")
    break;
}
