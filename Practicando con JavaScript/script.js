/*1*/
console.log("Ejercicio 1")
let nombre = "Gerony Castillo Pinales";
let edad = 20;
let ciudad = "Santo Domingo";
console.log("Mi nombre es " + nombre + ", tengo " + edad + " años y vivo en " + ciudad + ".");

/*2*/
let numero = prompt("Ejercicip 2: Ingresa un número para multiplicarlo por 2");
numero = Number(numero);

let resultado = numero * 2;

alert("El resultado es: " + resultado);

/*3*/
console.log("Ejercicio 3")
function sumar(a, b){
    return a + b;
}
console.log("La suma de 5+7 es:", sumar(5, 7));

/*4*/
document.getElementById("color").addEventListener("click", function(){
    document.body.style.backgroundColor = "orange";
});

/*5*/
console.log("Ejercicio 5")
function esPrimo(num){

    if(num < 2) return false;

    for(let i = 2; i < num; i++){
        if(num % i === 0){
            return false;
        }
    }

    return true;
}

for(let i = 1; i <= 1000; i++){
    if(esPrimo(i)){
        console.log(i);
    }
}

/*6*/
console.log("Ejercicio 6")
function esPerfecto(numero){

    let suma = 0;

    for(let i = 1; i < numero; i++){
        if(numero % i === 0){
            suma += i;
        }
    }

    return suma === numero;
}

console.log("¿6 es perfecto?", esPerfecto(6));
console.log("¿12 es perfecto?", esPerfecto(12));
console.log("¿28 es perfecto?", esPerfecto(28));

/*7*/
let numUsuario = Number(prompt("Ejercicio 7: Ingresa un número para determinar si es Primo o Perfecto"));

let primo = esPrimo(numUsuario);
let perfecto = esPerfecto(numUsuario);

if(primo && perfecto){
    alert("El número es primo y perfecto");
}
else if(primo){
    alert("El número es primo");
}
else if(perfecto){
    alert("El número es perfecto");
}
else{
    alert("El número no es primo ni perfecto");
}

/*8*/
document.getElementById("Ejercicio8").addEventListener("click", function(){
    console.log("El botón fue presionado");
});

/*9*/
let elementos = document.querySelectorAll("li");

elementos.forEach(function(item){

    item.addEventListener("mouseover", function(){
        item.style.backgroundColor = "purple";
    });

});

/*10*/

document.getElementById("Texto").addEventListener("keydown", function(event){

    console.log("Tecla presionada:", event.key);

});

