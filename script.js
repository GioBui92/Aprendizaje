// Mi primer JavaScript//
let boton = document.querySelector(".mi-boton");

boton.addEventListener("click", function(){
    let nombre =prompt("¿Como te llamas?");
    alert("¡Hola " + nombre + "¡ Bienvenido a la pagina de Giovany");
});

let botoncolor = document.querySelector(".boton-color");

botoncolor.addEventListener("click", function(){ 
    let colores = ["#f0e6ff", "#e6fff0", "#fff0e6", "#e6f0ff", "#ffe6e6"];
    let aleatorio = Math.floor(Math.random() * colores.length);
    document.body.style.backgroundColor = colores[aleatorio];
});

let boton2 = document.querySelector(".boton-hablame");

boton2.addEventListener("click", function(){
    let nombre2 =prompt("¿Como te llamas?");
    let saber =prompt("¿Que quiere saber de mi?");
    alert("¡Hola " + nombre2 + "! Me preguntas sobre: " + saber + ". ¡Con gusto te respondo!");
});

let titulo =document.querySelector("h1");

titulo.addEventListener("click", function(){
    titulo.style.color = "red";
    titulo.textContent = "¡Me hiciste clic!";
});

let botonAgregar = document.querySelector(".boton-agregar");
let inputTarea = document.querySelector(".input-tarea");
let listaTareas = document.querySelector(".lista-tareas");

botonAgregar.addEventListener("click", function(){
    let tarea = inputTarea.value;

    if(tarea === ""){
        alert(" +Escribe una tarea primero ");
        return;
    }

    let nuevaTarea = document.createElement("li");
    nuevaTarea.textContent = tarea;
    listaTareas.appendChild(nuevaTarea);
 
    inputTarea.value = "";
});
