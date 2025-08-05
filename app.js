let numeroSecreto = 0;
let intentos = 1;
let listNumerosSorteados = [];
let numeroMaximo = 10;
let numeroLimiteNuevoJuego = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //El usuario no acerto
        limpiarCaja();
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El numero es menor');
        }else {
            asignarTextoElemento('p', 'El numero es mayor');
        }
        intentos++;
    }
    return;
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = '';
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    //Si ya sorteamos todos los numeros
    if(listNumerosSorteados.length == numeroLimiteNuevoJuego){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles');
    }
    else{
        //Si el numero generado esta incluido en la lista
        if(listNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        }else{
            listNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
    
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Ingresa un numero del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiarCaja
    limpiarCaja();
    //IndicarMensaje de numero de intentos
    //Generar el numero aleatorio
    //Inicializar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', true);
    
}

condicionesIniciales();