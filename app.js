let numeroSecreto = generarNumeroSecreto();
let intentos = 1;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroSecreto);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste el número es ${numeroSecreto}! lo hiciste en ${intentos} ${intentos == 1 ? 'intento' : 'intentos'}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else if (numeroDeUsuario < numeroSecreto) {
        asignarTextoElemento('p', `El número secreto es mayor.`);
    } else if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento('p', `El número secreto es menor.`);
    }
    intentos++;
    limpiarCaja();
    return;
}
function limpiarCaja () {
    document.querySelector('#valorUsuario').value = '';
    return;
}
/*
function reiniciarJuego() {
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    asignarTextoElemento('p', `Indica un número del 1 al 10`);
    document.getElementById('valorUsuario').value = '';
    console.log(numeroSecreto);
}
document.getElementById('btnComprobar').addEventListener('click', verificarIntento);
document.getElementById('btnReiniciar').addEventListener('click', reiniciarJuego);
*/

function generarNumeroSecreto() {
    return Math.floor(Math.random()*10)+1;

}


asignarTextoElemento('h1','Juego del número secreto!');
asignarTextoElemento('p',`Indica un número del 1 al 10`);