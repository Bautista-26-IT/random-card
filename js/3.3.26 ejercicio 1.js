// let toDoList = {
//   "tipo de tarea": "Compras",
//   dia: "Viernes",
//   productos: ["Leche", "Pollo", "Huevos", "Arroz"],
//   "cantidad de productos": 4,
//   estado: "pendiente",
//   notificacion: function() {
//     alert("Esta tarea tiene una prioridad urgente!");
//   }
// };

 function backgroundColor(){

  let h1 = document.querySelector("h1")

//   alert("test")
  if(h1.style.backgroundColor === "red"){
    h1.style.backgroundColor = "";
  } else {
    h1.style.backgroundColor = "red";
  }
}

function mostrarIMG() {
  let img = document.querySelector("img")

  if (img.style.display === "none") {
     (img.style.display = "block")
  
    } else {
      img.style.display = "none";
      
  }

}

const numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const palos = ["♠", "♣", "♥", "♦"];


function dibujarTarjeta() {
  let indicePalo = Math.floor(Math.random() * palos.length);
  let indiceValor = Math.floor(Math.random() * valores.length);

  let paloElegido =palos[indicePalo];
  let valorElegido = valoores[indiceValor]

  document.querySelector(".number")
  document.querySelector(".top")
  document.querySelector(".buttom")
}

dibujarTarjeta();

